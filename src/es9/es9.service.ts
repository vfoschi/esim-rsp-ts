import { Injectable, Logger, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Order } from '../orders/order.entity';
import { ProfilesService } from '../profiles/profiles.service';
import { ProfileState, OrderStatus } from '../common/enums/profile-state.enum';
import { Es9InitiateAuthDto, Es9AuthenticateClientDto, Es9GetBppDto } from './es9.dto';

/**
 * ES9+ Interface — SGP.22 Section 5
 * Handles LPA (device) ↔ SM-DP+ communication for profile download.
 *
 * NOTE: In production this layer involves full PKI/ECDSA mutual authentication
 * per GSMA SGP.22 §5.6. This implementation provides the structural skeleton
 * with placeholder crypto stubs — replace with real HSM/certificate logic.
 */
@Injectable()
export class Es9Service {
  private readonly logger = new Logger(Es9Service.name);

  /** In-memory session store for auth handshakes (use Redis in production) */
  private readonly authSessions = new Map<string, { eid: string; iccid?: string; step: string }>();

  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    private readonly profilesService: ProfilesService,
  ) {}

  /**
   * ES9+ InitiateAuthentication — SGP.22 §5.6.1
   * SM-DP+ generates a transaction ID and server challenge.
   */
  async initiateAuthentication(dto: Es9InitiateAuthDto): Promise<object> {
    const transactionId = uuidv4();

    // Find the order linked to this EID (or by activationCode/matchingId)
    let iccid: string | undefined;
    if (dto.activationCode) {
      // TODO: lookup by matchingId when activationCode is provided
      this.logger.debug(`InitiateAuth: looking up by activationCode=${dto.activationCode}`);
    }

    this.authSessions.set(transactionId, { eid: dto.eid, iccid, step: 'initiated' });

    // In production: generate serverChallenge via HSM, return CERT.DPauth.ECDSA
    const serverChallenge = Buffer.from(uuidv4().replace(/-/g, ''), 'hex').toString('base64');

    this.logger.log(`ES9+ InitiateAuth: EID=${dto.eid} txId=${transactionId}`);

    return {
      transactionId,
      serverChallenge,
      serverAddress: process.env.SMDP_ADDRESS ?? 'rsp.technacy.local',
      // Production: add svn, serverCertificate fields
    };
  }

  /**
   * ES9+ AuthenticateClient — SGP.22 §5.6.3
   * Verifies eUICC signature and resolves the profile ICCID.
   */
  async authenticateClient(dto: Es9AuthenticateClientDto): Promise<object> {
    const session = this.authSessions.get(dto.transactionId);
    if (!session) throw new NotFoundException(`Transaction ${dto.transactionId} not found or expired`);
    if (session.step !== 'initiated') throw new BadRequestException(`Transaction ${dto.transactionId} in wrong state: ${session.step}`);

    // TODO: verify euiccSignature against euiccInfo2 using CERT.EUICC.ECDSA
    this.logger.debug(`ES9+ AuthenticateClient: txId=${dto.transactionId} EID=${session.eid} [signature verification stub]`);

    // Find available order for this EID
    const order = await this.orderRepo.findOne({ where: { eid: session.eid, status: OrderStatus.RELEASED } });
    if (!order) throw new NotFoundException(`No RELEASED order for EID=${session.eid}`);

    session.iccid = order.iccid;
    session.step = 'authenticated';

    this.logger.log(`ES9+ AuthenticateClient OK: txId=${dto.transactionId} ICCID=${order.iccid}`);

    return {
      transactionId: dto.transactionId,
      iccid: order.iccid,
      // Production: add profileMetadata, smdpSigned2, smdpSignature2, CERT.DPpb.ECDSA
    };
  }

  /**
   * ES9+ GetBoundProfilePackage — SGP.22 §5.6.4
   * Returns the encrypted Bound Profile Package (BPP) ready for installation.
   */
  async getBoundProfilePackage(dto: Es9GetBppDto): Promise<object> {
    const session = this.authSessions.get(dto.transactionId);
    if (!session) throw new NotFoundException(`Transaction ${dto.transactionId} not found`);
    if (session.step !== 'authenticated') throw new BadRequestException(`Transaction ${dto.transactionId} not authenticated`);
    if (!session.iccid) throw new BadRequestException('No ICCID resolved for this transaction');

    // TODO: decrypt prepareDownloadResponse, bind profile with eUICC keys, return BPP
    this.logger.debug(`ES9+ GetBPP: txId=${dto.transactionId} ICCID=${session.iccid} [BPP generation stub]`);

    await this.profilesService.updateState(session.iccid, ProfileState.DOWNLOADED);

    const order = await this.orderRepo.findOne({ where: { iccid: session.iccid } });
    if (order) { order.status = OrderStatus.DOWNLOADED; await this.orderRepo.save(order); }

    this.authSessions.delete(dto.transactionId);

    this.logger.log(`ES9+ GetBPP: ICCID=${session.iccid} profile DOWNLOADED`);

    return {
      transactionId: dto.transactionId,
      iccid: session.iccid,
      boundProfilePackage: 'BPP_STUB_REPLACE_WITH_REAL_ENCRYPTED_PACKAGE',
      // Production: base64-encoded ASN.1 BPP per SGP.22 §2.5.5
    };
  }
}

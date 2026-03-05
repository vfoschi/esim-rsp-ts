import { Injectable, Logger, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Order } from '../orders/order.entity';
import { Notification } from '../orders/notification.entity';
import { ProfilesService } from '../profiles/profiles.service';
import { ProfileState, OrderStatus, NotificationEvent } from '../common/enums/profile-state.enum';
import { Es2DownloadOrderDto, Es2ConfirmOrderDto, Es2CancelOrderDto, Es2HandleNotificationDto } from './es2.dto';

@Injectable()
export class Es2Service {
  private readonly logger = new Logger(Es2Service.name);

  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(Notification)
    private readonly notifRepo: Repository<Notification>,
    private readonly profilesService: ProfilesService,
  ) {}

  /**
   * ES2+ DownloadOrder — SGP.22 §6.3.2
   * Allocates a profile for a specific EID and creates the order.
   */
  async downloadOrder(dto: Es2DownloadOrderDto): Promise<Order> {
    const profile = await this.profilesService.findByIccid(dto.iccid);

    if (profile.state !== ProfileState.AVAILABLE) {
      throw new BadRequestException(`Profile ICCID=${dto.iccid} is not in AVAILABLE state (current: ${profile.state})`);
    }

    await this.profilesService.assignEid(dto.iccid, dto.eid);

    const order = this.orderRepo.create({
      eid: dto.eid,
      iccid: dto.iccid,
      profile,
      status: OrderStatus.RELEASED,
      transactionId: uuidv4(),
      requester: dto.requester,
    });

    this.logger.log(`ES2+ DownloadOrder: EID=${dto.eid} ICCID=${dto.iccid} txId=${order.transactionId}`);
    return this.orderRepo.save(order);
  }

  /**
   * ES2+ ConfirmOrder — SGP.22 §6.3.3
   */
  async confirmOrder(dto: Es2ConfirmOrderDto): Promise<Order> {
    const order = await this.orderRepo.findOne({ where: { iccid: dto.iccid, status: OrderStatus.RELEASED } });
    if (!order) throw new NotFoundException(`No RELEASED order found for ICCID=${dto.iccid}`);

    order.status = OrderStatus.DOWNLOADED;
    if (dto.eid) order.eid = dto.eid;

    await this.profilesService.updateState(dto.iccid, ProfileState.DOWNLOADED);

    this.logger.log(`ES2+ ConfirmOrder: ICCID=${dto.iccid} → DOWNLOADED`);
    return this.orderRepo.save(order);
  }

  /**
   * ES2+ CancelOrder — SGP.22 §6.3.4
   */
  async cancelOrder(dto: Es2CancelOrderDto): Promise<Order> {
    const order = await this.orderRepo.findOne({
      where: [{ iccid: dto.iccid, status: OrderStatus.RELEASED }, { iccid: dto.iccid, status: OrderStatus.DOWNLOADED }],
    });
    if (!order) throw new NotFoundException(`No active order found for ICCID=${dto.iccid}`);

    order.status = OrderStatus.REVOKED;
    order.errorReason = dto.cancelReason ?? 'Cancelled by operator';

    await this.profilesService.updateState(dto.iccid, ProfileState.AVAILABLE);

    this.logger.warn(`ES2+ CancelOrder: ICCID=${dto.iccid} reason=${order.errorReason}`);
    return this.orderRepo.save(order);
  }

  /**
   * ES2+ HandleNotification — SGP.22 §6.3.5
   * Processes a notification from the eUICC/device (install/enable/disable/delete).
   */
  async handleNotification(dto: Es2HandleNotificationDto): Promise<Notification> {
    const existing = await this.notifRepo.findOne({ where: { iccid: dto.iccid, seqNumber: dto.seqNumber } });
    if (existing?.processed) {
      this.logger.warn(`Duplicate notification seq=${dto.seqNumber} ICCID=${dto.iccid}, skipping`);
      return existing;
    }

    const notif = existing ?? this.notifRepo.create({
      iccid: dto.iccid,
      seqNumber: dto.seqNumber,
      event: NotificationEvent.INSTALL,
      notificationAddress: dto.notificationAddress,
    });

    notif.processed = true;

    // Update profile state based on event
    const order = await this.orderRepo.findOne({ where: { iccid: dto.iccid } });
    if (order) {
      order.status = OrderStatus.INSTALLED;
      await this.orderRepo.save(order);
    }
    await this.profilesService.updateState(dto.iccid, ProfileState.INSTALLED);

    this.logger.log(`ES2+ HandleNotification: ICCID=${dto.iccid} seq=${dto.seqNumber}`);
    return this.notifRepo.save(notif);
  }

  async listOrders(): Promise<Order[]> {
    return this.orderRepo.find({ order: { createdAt: 'DESC' } });
  }
}

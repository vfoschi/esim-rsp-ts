"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var Es9Service_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Es9Service = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const uuid_1 = require("uuid");
const order_entity_1 = require("../orders/order.entity");
const profiles_service_1 = require("../profiles/profiles.service");
const profile_state_enum_1 = require("../common/enums/profile-state.enum");
let Es9Service = Es9Service_1 = class Es9Service {
    orderRepo;
    profilesService;
    logger = new common_1.Logger(Es9Service_1.name);
    authSessions = new Map();
    constructor(orderRepo, profilesService) {
        this.orderRepo = orderRepo;
        this.profilesService = profilesService;
    }
    async initiateAuthentication(dto) {
        const transactionId = (0, uuid_1.v4)();
        let iccid;
        if (dto.activationCode) {
            this.logger.debug(`InitiateAuth: looking up by activationCode=${dto.activationCode}`);
        }
        this.authSessions.set(transactionId, { eid: dto.eid, iccid, step: 'initiated' });
        const serverChallenge = Buffer.from((0, uuid_1.v4)().replace(/-/g, ''), 'hex').toString('base64');
        this.logger.log(`ES9+ InitiateAuth: EID=${dto.eid} txId=${transactionId}`);
        return {
            transactionId,
            serverChallenge,
            serverAddress: process.env.SMDP_ADDRESS ?? 'rsp.technacy.local',
        };
    }
    async authenticateClient(dto) {
        const session = this.authSessions.get(dto.transactionId);
        if (!session)
            throw new common_1.NotFoundException(`Transaction ${dto.transactionId} not found or expired`);
        if (session.step !== 'initiated')
            throw new common_1.BadRequestException(`Transaction ${dto.transactionId} in wrong state: ${session.step}`);
        this.logger.debug(`ES9+ AuthenticateClient: txId=${dto.transactionId} EID=${session.eid} [signature verification stub]`);
        const order = await this.orderRepo.findOne({ where: { eid: session.eid, status: profile_state_enum_1.OrderStatus.RELEASED } });
        if (!order)
            throw new common_1.NotFoundException(`No RELEASED order for EID=${session.eid}`);
        session.iccid = order.iccid;
        session.step = 'authenticated';
        this.logger.log(`ES9+ AuthenticateClient OK: txId=${dto.transactionId} ICCID=${order.iccid}`);
        return {
            transactionId: dto.transactionId,
            iccid: order.iccid,
        };
    }
    async getBoundProfilePackage(dto) {
        const session = this.authSessions.get(dto.transactionId);
        if (!session)
            throw new common_1.NotFoundException(`Transaction ${dto.transactionId} not found`);
        if (session.step !== 'authenticated')
            throw new common_1.BadRequestException(`Transaction ${dto.transactionId} not authenticated`);
        if (!session.iccid)
            throw new common_1.BadRequestException('No ICCID resolved for this transaction');
        this.logger.debug(`ES9+ GetBPP: txId=${dto.transactionId} ICCID=${session.iccid} [BPP generation stub]`);
        await this.profilesService.updateState(session.iccid, profile_state_enum_1.ProfileState.DOWNLOADED);
        const order = await this.orderRepo.findOne({ where: { iccid: session.iccid } });
        if (order) {
            order.status = profile_state_enum_1.OrderStatus.DOWNLOADED;
            await this.orderRepo.save(order);
        }
        this.authSessions.delete(dto.transactionId);
        this.logger.log(`ES9+ GetBPP: ICCID=${session.iccid} profile DOWNLOADED`);
        return {
            transactionId: dto.transactionId,
            iccid: session.iccid,
            boundProfilePackage: 'BPP_STUB_REPLACE_WITH_REAL_ENCRYPTED_PACKAGE',
        };
    }
};
exports.Es9Service = Es9Service;
exports.Es9Service = Es9Service = Es9Service_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        profiles_service_1.ProfilesService])
], Es9Service);
//# sourceMappingURL=es9.service.js.map
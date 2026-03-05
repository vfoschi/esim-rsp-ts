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
var Es2Service_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Es2Service = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const uuid_1 = require("uuid");
const order_entity_1 = require("../orders/order.entity");
const notification_entity_1 = require("../orders/notification.entity");
const profiles_service_1 = require("../profiles/profiles.service");
const profile_state_enum_1 = require("../common/enums/profile-state.enum");
let Es2Service = Es2Service_1 = class Es2Service {
    orderRepo;
    notifRepo;
    profilesService;
    logger = new common_1.Logger(Es2Service_1.name);
    constructor(orderRepo, notifRepo, profilesService) {
        this.orderRepo = orderRepo;
        this.notifRepo = notifRepo;
        this.profilesService = profilesService;
    }
    async downloadOrder(dto) {
        const profile = await this.profilesService.findByIccid(dto.iccid);
        if (profile.state !== profile_state_enum_1.ProfileState.AVAILABLE) {
            throw new common_1.BadRequestException(`Profile ICCID=${dto.iccid} is not in AVAILABLE state (current: ${profile.state})`);
        }
        await this.profilesService.assignEid(dto.iccid, dto.eid);
        const order = this.orderRepo.create({
            eid: dto.eid,
            iccid: dto.iccid,
            profile,
            status: profile_state_enum_1.OrderStatus.RELEASED,
            transactionId: (0, uuid_1.v4)(),
            requester: dto.requester,
        });
        this.logger.log(`ES2+ DownloadOrder: EID=${dto.eid} ICCID=${dto.iccid} txId=${order.transactionId}`);
        return this.orderRepo.save(order);
    }
    async confirmOrder(dto) {
        const order = await this.orderRepo.findOne({ where: { iccid: dto.iccid, status: profile_state_enum_1.OrderStatus.RELEASED } });
        if (!order)
            throw new common_1.NotFoundException(`No RELEASED order found for ICCID=${dto.iccid}`);
        order.status = profile_state_enum_1.OrderStatus.DOWNLOADED;
        if (dto.eid)
            order.eid = dto.eid;
        await this.profilesService.updateState(dto.iccid, profile_state_enum_1.ProfileState.DOWNLOADED);
        this.logger.log(`ES2+ ConfirmOrder: ICCID=${dto.iccid} → DOWNLOADED`);
        return this.orderRepo.save(order);
    }
    async cancelOrder(dto) {
        const order = await this.orderRepo.findOne({
            where: [{ iccid: dto.iccid, status: profile_state_enum_1.OrderStatus.RELEASED }, { iccid: dto.iccid, status: profile_state_enum_1.OrderStatus.DOWNLOADED }],
        });
        if (!order)
            throw new common_1.NotFoundException(`No active order found for ICCID=${dto.iccid}`);
        order.status = profile_state_enum_1.OrderStatus.REVOKED;
        order.errorReason = dto.cancelReason ?? 'Cancelled by operator';
        await this.profilesService.updateState(dto.iccid, profile_state_enum_1.ProfileState.AVAILABLE);
        this.logger.warn(`ES2+ CancelOrder: ICCID=${dto.iccid} reason=${order.errorReason}`);
        return this.orderRepo.save(order);
    }
    async handleNotification(dto) {
        const existing = await this.notifRepo.findOne({ where: { iccid: dto.iccid, seqNumber: dto.seqNumber } });
        if (existing?.processed) {
            this.logger.warn(`Duplicate notification seq=${dto.seqNumber} ICCID=${dto.iccid}, skipping`);
            return existing;
        }
        const notif = existing ?? this.notifRepo.create({
            iccid: dto.iccid,
            seqNumber: dto.seqNumber,
            event: profile_state_enum_1.NotificationEvent.INSTALL,
            notificationAddress: dto.notificationAddress,
        });
        notif.processed = true;
        const order = await this.orderRepo.findOne({ where: { iccid: dto.iccid } });
        if (order) {
            order.status = profile_state_enum_1.OrderStatus.INSTALLED;
            await this.orderRepo.save(order);
        }
        await this.profilesService.updateState(dto.iccid, profile_state_enum_1.ProfileState.INSTALLED);
        this.logger.log(`ES2+ HandleNotification: ICCID=${dto.iccid} seq=${dto.seqNumber}`);
        return this.notifRepo.save(notif);
    }
    async listOrders() {
        return this.orderRepo.find({ order: { createdAt: 'DESC' } });
    }
};
exports.Es2Service = Es2Service;
exports.Es2Service = Es2Service = Es2Service_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(notification_entity_1.Notification)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        profiles_service_1.ProfilesService])
], Es2Service);
//# sourceMappingURL=es2.service.js.map
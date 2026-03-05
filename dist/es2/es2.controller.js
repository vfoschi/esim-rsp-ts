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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Es2Controller = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const es2_service_1 = require("./es2.service");
const es2_dto_1 = require("./es2.dto");
let Es2Controller = class Es2Controller {
    es2Service;
    constructor(es2Service) {
        this.es2Service = es2Service;
    }
    downloadOrder(dto) {
        return this.es2Service.downloadOrder(dto);
    }
    confirmOrder(dto) {
        return this.es2Service.confirmOrder(dto);
    }
    cancelOrder(dto) {
        return this.es2Service.cancelOrder(dto);
    }
    handleNotification(dto) {
        return this.es2Service.handleNotification(dto);
    }
    listOrders() {
        return this.es2Service.listOrders();
    }
};
exports.Es2Controller = Es2Controller;
__decorate([
    (0, common_1.Post)('downloadOrder'),
    (0, swagger_1.ApiOperation)({ summary: 'ES2+ DownloadOrder §6.3.2 — Allocate profile to EID' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Order created, profile allocated' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [es2_dto_1.Es2DownloadOrderDto]),
    __metadata("design:returntype", void 0)
], Es2Controller.prototype, "downloadOrder", null);
__decorate([
    (0, common_1.Post)('confirmOrder'),
    (0, swagger_1.ApiOperation)({ summary: 'ES2+ ConfirmOrder §6.3.3 — Confirm pending order' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [es2_dto_1.Es2ConfirmOrderDto]),
    __metadata("design:returntype", void 0)
], Es2Controller.prototype, "confirmOrder", null);
__decorate([
    (0, common_1.Post)('cancelOrder'),
    (0, swagger_1.ApiOperation)({ summary: 'ES2+ CancelOrder §6.3.4 — Cancel and revoke profile' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [es2_dto_1.Es2CancelOrderDto]),
    __metadata("design:returntype", void 0)
], Es2Controller.prototype, "cancelOrder", null);
__decorate([
    (0, common_1.Post)('handleNotification'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'ES2+ HandleNotification §6.3.5 — Process eUICC notification' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [es2_dto_1.Es2HandleNotificationDto]),
    __metadata("design:returntype", void 0)
], Es2Controller.prototype, "handleNotification", null);
__decorate([
    (0, common_1.Get)('orders'),
    (0, swagger_1.ApiOperation)({ summary: 'List all orders' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Es2Controller.prototype, "listOrders", null);
exports.Es2Controller = Es2Controller = __decorate([
    (0, swagger_1.ApiTags)('ES2+ (Operator → SM-DP+)'),
    (0, common_1.Controller)('es2plus'),
    __metadata("design:paramtypes", [es2_service_1.Es2Service])
], Es2Controller);
//# sourceMappingURL=es2.controller.js.map
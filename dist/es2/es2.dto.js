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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Es2HandleNotificationDto = exports.Es2CancelOrderDto = exports.Es2ConfirmOrderDto = exports.Es2DownloadOrderDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class Es2DownloadOrderDto {
    eid;
    iccid;
    requester;
}
exports.Es2DownloadOrderDto = Es2DownloadOrderDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'EID of the target eUICC (32 hex chars)', example: '89049032004008882600020000000000' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(32, 32),
    (0, class_validator_1.Matches)(/^[0-9A-Fa-f]{32}$/, { message: 'EID must be 32 hex characters' }),
    __metadata("design:type", String)
], Es2DownloadOrderDto.prototype, "eid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ICCID of the profile to assign', example: '8939100001234567890' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(19, 20),
    __metadata("design:type", String)
], Es2DownloadOrderDto.prototype, "iccid", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Requester / operator reference' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es2DownloadOrderDto.prototype, "requester", void 0);
class Es2ConfirmOrderDto {
    iccid;
    eid;
    releaseFlag;
}
exports.Es2ConfirmOrderDto = Es2ConfirmOrderDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ICCID of the profile to confirm' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(19, 20),
    __metadata("design:type", String)
], Es2ConfirmOrderDto.prototype, "iccid", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'EID, required if not set on DownloadOrder' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es2ConfirmOrderDto.prototype, "eid", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Release profile immediately after confirmation', default: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], Es2ConfirmOrderDto.prototype, "releaseFlag", void 0);
class Es2CancelOrderDto {
    iccid;
    cancelReason;
}
exports.Es2CancelOrderDto = Es2CancelOrderDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ICCID of the profile to cancel' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(19, 20),
    __metadata("design:type", String)
], Es2CancelOrderDto.prototype, "iccid", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es2CancelOrderDto.prototype, "cancelReason", void 0);
class Es2HandleNotificationDto {
    seqNumber;
    iccid;
    notificationAddress;
}
exports.Es2HandleNotificationDto = Es2HandleNotificationDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Pending notification sequence number' }),
    __metadata("design:type", Number)
], Es2HandleNotificationDto.prototype, "seqNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ICCID from the notification' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es2HandleNotificationDto.prototype, "iccid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Notification address (SM-DP+ hostname)' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es2HandleNotificationDto.prototype, "notificationAddress", void 0);
//# sourceMappingURL=es2.dto.js.map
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
exports.CreateProfileDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const profile_state_enum_1 = require("../../common/enums/profile-state.enum");
class CreateProfileDto {
    iccid;
    smdpAddress;
    matchingId;
    profileClass;
    serviceProviderName;
    profileName;
    mccMnc;
    isoCountryCode;
}
exports.CreateProfileDto = CreateProfileDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ICCID (19-20 digits)', example: '8939100001234567890' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(19, 20),
    (0, class_validator_1.Matches)(/^\d+$/, { message: 'ICCID must contain only digits' }),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "iccid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'SM-DP+ server address', example: 'rsp.example.com' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "smdpAddress", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Matching ID / activation code' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "matchingId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: profile_state_enum_1.ProfileClass, default: profile_state_enum_1.ProfileClass.OPERATIONAL }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(profile_state_enum_1.ProfileClass),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "profileClass", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "serviceProviderName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "profileName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '22210' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\d{5,6}$/),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "mccMnc", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'IT' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(2, 2),
    __metadata("design:type", String)
], CreateProfileDto.prototype, "isoCountryCode", void 0);
//# sourceMappingURL=create-profile.dto.js.map
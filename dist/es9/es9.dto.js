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
exports.Es9GetBppDto = exports.Es9AuthenticateClientDto = exports.Es9InitiateAuthDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class Es9InitiateAuthDto {
    eid;
    euiccChallenge;
    euiccInfo1;
    activationCode;
}
exports.Es9InitiateAuthDto = Es9InitiateAuthDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'EID of the initiating eUICC', example: '89049032004008882600020000000000' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(32, 32),
    __metadata("design:type", String)
], Es9InitiateAuthDto.prototype, "eid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'eUICC challenge (base64)', example: 'abc123==' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es9InitiateAuthDto.prototype, "euiccChallenge", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'eUICC Info1 (base64-encoded ASN.1)', example: 'MIIB...' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es9InitiateAuthDto.prototype, "euiccInfo1", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Activation code (matching ID)', example: 'MATCH-ABC-123' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es9InitiateAuthDto.prototype, "activationCode", void 0);
class Es9AuthenticateClientDto {
    transactionId;
    authenticatedEuiccInfo2;
    euiccSignature;
}
exports.Es9AuthenticateClientDto = Es9AuthenticateClientDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction ID from InitiateAuthentication' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es9AuthenticateClientDto.prototype, "transactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Authenticated eUICC Info2 (base64)', example: 'MIIC...' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es9AuthenticateClientDto.prototype, "authenticatedEuiccInfo2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'eUICC signature over auth data (base64)' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es9AuthenticateClientDto.prototype, "euiccSignature", void 0);
class Es9GetBppDto {
    transactionId;
    prepareDownloadResponse;
}
exports.Es9GetBppDto = Es9GetBppDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction ID from AuthenticateClient' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es9GetBppDto.prototype, "transactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'PrepareDownload signed data from eUICC (base64)' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], Es9GetBppDto.prototype, "prepareDownloadResponse", void 0);
//# sourceMappingURL=es9.dto.js.map
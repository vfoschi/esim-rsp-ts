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
exports.Es9Controller = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const es9_service_1 = require("./es9.service");
const es9_dto_1 = require("./es9.dto");
let Es9Controller = class Es9Controller {
    es9Service;
    constructor(es9Service) {
        this.es9Service = es9Service;
    }
    initiateAuthentication(dto) {
        return this.es9Service.initiateAuthentication(dto);
    }
    authenticateClient(dto) {
        return this.es9Service.authenticateClient(dto);
    }
    getBoundProfilePackage(dto) {
        return this.es9Service.getBoundProfilePackage(dto);
    }
};
exports.Es9Controller = Es9Controller;
__decorate([
    (0, common_1.Post)('initiateAuthentication'),
    (0, swagger_1.ApiOperation)({ summary: 'ES9+ InitiateAuthentication §5.6.1 — Start mutual auth' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Returns transactionId and serverChallenge' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [es9_dto_1.Es9InitiateAuthDto]),
    __metadata("design:returntype", void 0)
], Es9Controller.prototype, "initiateAuthentication", null);
__decorate([
    (0, common_1.Post)('authenticateClient'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'ES9+ AuthenticateClient §5.6.3 — Verify eUICC signature' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [es9_dto_1.Es9AuthenticateClientDto]),
    __metadata("design:returntype", void 0)
], Es9Controller.prototype, "authenticateClient", null);
__decorate([
    (0, common_1.Post)('getBoundProfilePackage'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'ES9+ GetBoundProfilePackage §5.6.4 — Return encrypted BPP' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [es9_dto_1.Es9GetBppDto]),
    __metadata("design:returntype", void 0)
], Es9Controller.prototype, "getBoundProfilePackage", null);
exports.Es9Controller = Es9Controller = __decorate([
    (0, swagger_1.ApiTags)('ES9+ (LPA → SM-DP+)'),
    (0, common_1.Controller)('gsma/rsp2/es9plus'),
    __metadata("design:paramtypes", [es9_service_1.Es9Service])
], Es9Controller);
//# sourceMappingURL=es9.controller.js.map
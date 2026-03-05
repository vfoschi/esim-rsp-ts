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
var ProfilesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const profile_entity_1 = require("./profile.entity");
const profile_state_enum_1 = require("../common/enums/profile-state.enum");
let ProfilesService = ProfilesService_1 = class ProfilesService {
    profileRepo;
    logger = new common_1.Logger(ProfilesService_1.name);
    constructor(profileRepo) {
        this.profileRepo = profileRepo;
    }
    async create(dto) {
        const existing = await this.profileRepo.findOne({ where: { iccid: dto.iccid } });
        if (existing) {
            throw new common_1.ConflictException(`Profile with ICCID ${dto.iccid} already exists`);
        }
        const profile = this.profileRepo.create(dto);
        this.logger.log(`Creating profile ICCID=${dto.iccid}`);
        return this.profileRepo.save(profile);
    }
    async findAll() {
        return this.profileRepo.find({ order: { createdAt: 'DESC' } });
    }
    async findByIccid(iccid) {
        const profile = await this.profileRepo.findOne({ where: { iccid } });
        if (!profile)
            throw new common_1.NotFoundException(`Profile ICCID=${iccid} not found`);
        return profile;
    }
    async findById(id) {
        const profile = await this.profileRepo.findOne({ where: { id } });
        if (!profile)
            throw new common_1.NotFoundException(`Profile id=${id} not found`);
        return profile;
    }
    async updateState(iccid, state) {
        const profile = await this.findByIccid(iccid);
        profile.state = state;
        this.logger.log(`Profile ICCID=${iccid} state → ${state}`);
        return this.profileRepo.save(profile);
    }
    async assignEid(iccid, eid) {
        const profile = await this.findByIccid(iccid);
        profile.eid = eid;
        return this.profileRepo.save(profile);
    }
    async delete(iccid) {
        const profile = await this.findByIccid(iccid);
        await this.updateState(iccid, profile_state_enum_1.ProfileState.DELETED);
        this.logger.warn(`Profile ICCID=${iccid} marked as DELETED`);
    }
};
exports.ProfilesService = ProfilesService;
exports.ProfilesService = ProfilesService = ProfilesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(profile_entity_1.Profile)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ProfilesService);
//# sourceMappingURL=profiles.service.js.map
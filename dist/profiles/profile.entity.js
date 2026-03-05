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
exports.Profile = void 0;
const typeorm_1 = require("typeorm");
const profile_state_enum_1 = require("../common/enums/profile-state.enum");
let Profile = class Profile {
    id;
    iccid;
    eid;
    smdpAddress;
    matchingId;
    state;
    profileClass;
    serviceProviderName;
    profileName;
    mccMnc;
    isoCountryCode;
    allowedVoip;
    createdAt;
    updatedAt;
};
exports.Profile = Profile;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Profile.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 20, unique: true }),
    __metadata("design:type", String)
], Profile.prototype, "iccid", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 32, nullable: true }),
    __metadata("design:type", String)
], Profile.prototype, "eid", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 255 }),
    __metadata("design:type", String)
], Profile.prototype, "smdpAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 128, nullable: true }),
    __metadata("design:type", String)
], Profile.prototype, "matchingId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: profile_state_enum_1.ProfileState, default: profile_state_enum_1.ProfileState.AVAILABLE }),
    __metadata("design:type", String)
], Profile.prototype, "state", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: profile_state_enum_1.ProfileClass, default: profile_state_enum_1.ProfileClass.OPERATIONAL }),
    __metadata("design:type", String)
], Profile.prototype, "profileClass", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 128, nullable: true }),
    __metadata("design:type", String)
], Profile.prototype, "serviceProviderName", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 128, nullable: true }),
    __metadata("design:type", String)
], Profile.prototype, "profileName", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 6, nullable: true }),
    __metadata("design:type", String)
], Profile.prototype, "mccMnc", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 2, nullable: true }),
    __metadata("design:type", String)
], Profile.prototype, "isoCountryCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], Profile.prototype, "allowedVoip", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Profile.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Profile.prototype, "updatedAt", void 0);
exports.Profile = Profile = __decorate([
    (0, typeorm_1.Entity)('profiles'),
    (0, typeorm_1.Index)(['iccid'], { unique: true }),
    (0, typeorm_1.Index)(['eid']),
    (0, typeorm_1.Index)(['state'])
], Profile);
//# sourceMappingURL=profile.entity.js.map
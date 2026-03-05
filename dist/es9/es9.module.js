"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Es9Module = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const order_entity_1 = require("../orders/order.entity");
const es9_service_1 = require("./es9.service");
const es9_controller_1 = require("./es9.controller");
const profiles_module_1 = require("../profiles/profiles.module");
let Es9Module = class Es9Module {
};
exports.Es9Module = Es9Module;
exports.Es9Module = Es9Module = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([order_entity_1.Order]), profiles_module_1.ProfilesModule],
        providers: [es9_service_1.Es9Service],
        controllers: [es9_controller_1.Es9Controller],
    })
], Es9Module);
//# sourceMappingURL=es9.module.js.map
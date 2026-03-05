"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Es2Module = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const order_entity_1 = require("../orders/order.entity");
const notification_entity_1 = require("../orders/notification.entity");
const es2_service_1 = require("./es2.service");
const es2_controller_1 = require("./es2.controller");
const profiles_module_1 = require("../profiles/profiles.module");
let Es2Module = class Es2Module {
};
exports.Es2Module = Es2Module;
exports.Es2Module = Es2Module = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([order_entity_1.Order, notification_entity_1.Notification]), profiles_module_1.ProfilesModule],
        providers: [es2_service_1.Es2Service],
        controllers: [es2_controller_1.Es2Controller],
        exports: [es2_service_1.Es2Service],
    })
], Es2Module);
//# sourceMappingURL=es2.module.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const profiles_module_1 = require("./profiles/profiles.module");
const es2_module_1 = require("./es2/es2.module");
const es9_module_1 = require("./es9/es9.module");
const profile_entity_1 = require("./profiles/profile.entity");
const order_entity_1 = require("./orders/order.entity");
const notification_entity_1 = require("./orders/notification.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'postgres',
                    host: config.get('DB_HOST', 'localhost'),
                    port: config.get('DB_PORT', 5432),
                    username: config.get('DB_USERNAME', 'postgres'),
                    password: config.get('DB_PASSWORD', 'postgres'),
                    database: config.get('DB_NAME', 'esim_rsp'),
                    entities: [profile_entity_1.Profile, order_entity_1.Order, notification_entity_1.Notification],
                    synchronize: config.get('NODE_ENV') !== 'production',
                    logging: config.get('DB_LOGGING') === 'true',
                }),
            }),
            profiles_module_1.ProfilesModule,
            es2_module_1.Es2Module,
            es9_module_1.Es9Module,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
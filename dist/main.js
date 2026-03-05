"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
const all_exceptions_filter_1 = require("./common/filters/all-exceptions.filter");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    app.useGlobalFilters(new all_exceptions_filter_1.AllExceptionsFilter());
    const config = new swagger_1.DocumentBuilder()
        .setTitle('eSIM RSP — SM-DP+ Server')
        .setDescription('Implementation of GSMA SGP.22 v3.1 Remote SIM Provisioning interfaces.\n\n' +
        '**ES2+** — Operator → SM-DP+ (profile lifecycle management)\n\n' +
        '**ES9+** — LPA (device) → SM-DP+ (profile download flow)')
        .setVersion('0.1.0')
        .addTag('ES2+ (Operator → SM-DP+)')
        .addTag('ES9+ (LPA → SM-DP+)')
        .addTag('Profiles')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api', app, document);
    const port = process.env.PORT ?? 3000;
    await app.listen(port);
    console.log(`🚀 eSIM RSP server running on http://localhost:${port}`);
    console.log(`📖 Swagger UI: http://localhost:${port}/api`);
}
bootstrap();
//# sourceMappingURL=main.js.map
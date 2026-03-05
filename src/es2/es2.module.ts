import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from '../orders/order.entity';
import { Notification } from '../orders/notification.entity';
import { Es2Service } from './es2.service';
import { Es2Controller } from './es2.controller';
import { ProfilesModule } from '../profiles/profiles.module';

@Module({
  imports: [TypeOrmModule.forFeature([Order, Notification]), ProfilesModule],
  providers: [Es2Service],
  controllers: [Es2Controller],
  exports: [Es2Service],
})
export class Es2Module {}

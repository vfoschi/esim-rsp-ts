import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from '../orders/order.entity';
import { Es9Service } from './es9.service';
import { Es9Controller } from './es9.controller';
import { ProfilesModule } from '../profiles/profiles.module';

@Module({
  imports: [TypeOrmModule.forFeature([Order]), ProfilesModule],
  providers: [Es9Service],
  controllers: [Es9Controller],
})
export class Es9Module {}

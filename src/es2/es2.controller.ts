import { Controller, Post, Get, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Es2Service } from './es2.service';
import { Es2DownloadOrderDto, Es2ConfirmOrderDto, Es2CancelOrderDto, Es2HandleNotificationDto } from './es2.dto';

/**
 * ES2+ Interface — SGP.22 Section 6
 * Used by the Operator (MNO) to manage profile lifecycle on the SM-DP+ server.
 */
@ApiTags('ES2+ (Operator → SM-DP+)')
@Controller('es2plus')
export class Es2Controller {
  constructor(private readonly es2Service: Es2Service) {}

  @Post('downloadOrder')
  @ApiOperation({ summary: 'ES2+ DownloadOrder §6.3.2 — Allocate profile to EID' })
  @ApiResponse({ status: 201, description: 'Order created, profile allocated' })
  downloadOrder(@Body() dto: Es2DownloadOrderDto) {
    return this.es2Service.downloadOrder(dto);
  }

  @Post('confirmOrder')
  @ApiOperation({ summary: 'ES2+ ConfirmOrder §6.3.3 — Confirm pending order' })
  confirmOrder(@Body() dto: Es2ConfirmOrderDto) {
    return this.es2Service.confirmOrder(dto);
  }

  @Post('cancelOrder')
  @ApiOperation({ summary: 'ES2+ CancelOrder §6.3.4 — Cancel and revoke profile' })
  cancelOrder(@Body() dto: Es2CancelOrderDto) {
    return this.es2Service.cancelOrder(dto);
  }

  @Post('handleNotification')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'ES2+ HandleNotification §6.3.5 — Process eUICC notification' })
  handleNotification(@Body() dto: Es2HandleNotificationDto) {
    return this.es2Service.handleNotification(dto);
  }

  @Get('orders')
  @ApiOperation({ summary: 'List all orders' })
  listOrders() {
    return this.es2Service.listOrders();
  }
}

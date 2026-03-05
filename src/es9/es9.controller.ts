import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Es9Service } from './es9.service';
import { Es9InitiateAuthDto, Es9AuthenticateClientDto, Es9GetBppDto } from './es9.dto';

/**
 * ES9+ Interface — SGP.22 Section 5
 * Used by the LPA on the device to download a profile from SM-DP+.
 */
@ApiTags('ES9+ (LPA → SM-DP+)')
@Controller('gsma/rsp2/es9plus')
export class Es9Controller {
  constructor(private readonly es9Service: Es9Service) {}

  @Post('initiateAuthentication')
  @ApiOperation({ summary: 'ES9+ InitiateAuthentication §5.6.1 — Start mutual auth' })
  @ApiResponse({ status: 201, description: 'Returns transactionId and serverChallenge' })
  initiateAuthentication(@Body() dto: Es9InitiateAuthDto) {
    return this.es9Service.initiateAuthentication(dto);
  }

  @Post('authenticateClient')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'ES9+ AuthenticateClient §5.6.3 — Verify eUICC signature' })
  authenticateClient(@Body() dto: Es9AuthenticateClientDto) {
    return this.es9Service.authenticateClient(dto);
  }

  @Post('getBoundProfilePackage')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'ES9+ GetBoundProfilePackage §5.6.4 — Return encrypted BPP' })
  getBoundProfilePackage(@Body() dto: Es9GetBppDto) {
    return this.es9Service.getBoundProfilePackage(dto);
  }
}

import { IsString, IsOptional, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * ES2+ DownloadOrder — SGP.22 §6.3.2
 * Allocates a profile for download on a specific eUICC.
 */
export class Es2DownloadOrderDto {
  @ApiProperty({ description: 'EID of the target eUICC (32 hex chars)', example: '89049032004008882600020000000000' })
  @IsString()
  @Length(32, 32)
  @Matches(/^[0-9A-Fa-f]{32}$/, { message: 'EID must be 32 hex characters' })
  eid: string;

  @ApiProperty({ description: 'ICCID of the profile to assign', example: '8939100001234567890' })
  @IsString()
  @Length(19, 20)
  iccid: string;

  @ApiPropertyOptional({ description: 'Requester / operator reference' })
  @IsOptional()
  @IsString()
  requester?: string;
}

/**
 * ES2+ ConfirmOrder — SGP.22 §6.3.3
 * Confirms a pending download order and optionally releases the profile.
 */
export class Es2ConfirmOrderDto {
  @ApiProperty({ description: 'ICCID of the profile to confirm' })
  @IsString()
  @Length(19, 20)
  iccid: string;

  @ApiPropertyOptional({ description: 'EID, required if not set on DownloadOrder' })
  @IsOptional()
  @IsString()
  eid?: string;

  @ApiPropertyOptional({ description: 'Release profile immediately after confirmation', default: true })
  @IsOptional()
  releaseFlag?: boolean;
}

/**
 * ES2+ CancelOrder — SGP.22 §6.3.4
 * Cancels a pending order and revokes the profile.
 */
export class Es2CancelOrderDto {
  @ApiProperty({ description: 'ICCID of the profile to cancel' })
  @IsString()
  @Length(19, 20)
  iccid: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  cancelReason?: string;
}

/**
 * ES2+ HandleNotification — SGP.22 §6.3.5
 * Acknowledges a notification received from the eUICC/device.
 */
export class Es2HandleNotificationDto {
  @ApiProperty({ description: 'Pending notification sequence number' })
  seqNumber: number;

  @ApiProperty({ description: 'ICCID from the notification' })
  @IsString()
  iccid: string;

  @ApiProperty({ description: 'Notification address (SM-DP+ hostname)' })
  @IsString()
  notificationAddress: string;
}

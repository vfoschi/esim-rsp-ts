import { IsString, IsOptional, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * ES9+ InitiateAuthentication — SGP.22 §5.6.1
 * Called by the LPA to initiate mutual authentication with SM-DP+.
 */
export class Es9InitiateAuthDto {
  @ApiProperty({ description: 'EID of the initiating eUICC', example: '89049032004008882600020000000000' })
  @IsString()
  @Length(32, 32)
  eid: string;

  @ApiProperty({ description: 'eUICC challenge (base64)', example: 'abc123==' })
  @IsString()
  euiccChallenge: string;

  @ApiProperty({ description: 'eUICC Info1 (base64-encoded ASN.1)', example: 'MIIB...' })
  @IsString()
  euiccInfo1: string;

  @ApiPropertyOptional({ description: 'Activation code (matching ID)', example: 'MATCH-ABC-123' })
  @IsOptional()
  @IsString()
  activationCode?: string;
}

/**
 * ES9+ AuthenticateClient — SGP.22 §5.6.3
 * Completes mutual authentication; LPA sends eUICC signed data.
 */
export class Es9AuthenticateClientDto {
  @ApiProperty({ description: 'Transaction ID from InitiateAuthentication' })
  @IsString()
  transactionId: string;

  @ApiProperty({ description: 'Authenticated eUICC Info2 (base64)', example: 'MIIC...' })
  @IsString()
  authenticatedEuiccInfo2: string;

  @ApiProperty({ description: 'eUICC signature over auth data (base64)' })
  @IsString()
  euiccSignature: string;
}

/**
 * ES9+ GetBoundProfilePackage — SGP.22 §5.6.4
 * LPA requests the encrypted Bound Profile Package (BPP) for installation.
 */
export class Es9GetBppDto {
  @ApiProperty({ description: 'Transaction ID from AuthenticateClient' })
  @IsString()
  transactionId: string;

  @ApiProperty({ description: 'PrepareDownload signed data from eUICC (base64)' })
  @IsString()
  prepareDownloadResponse: string;
}

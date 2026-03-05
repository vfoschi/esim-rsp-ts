import { IsString, IsOptional, IsEnum, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProfileClass } from '../../common/enums/profile-state.enum';

export class CreateProfileDto {
  @ApiProperty({ description: 'ICCID (19-20 digits)', example: '8939100001234567890' })
  @IsString()
  @Length(19, 20)
  @Matches(/^\d+$/, { message: 'ICCID must contain only digits' })
  iccid: string;

  @ApiProperty({ description: 'SM-DP+ server address', example: 'rsp.example.com' })
  @IsString()
  smdpAddress: string;

  @ApiPropertyOptional({ description: 'Matching ID / activation code' })
  @IsOptional()
  @IsString()
  matchingId?: string;

  @ApiPropertyOptional({ enum: ProfileClass, default: ProfileClass.OPERATIONAL })
  @IsOptional()
  @IsEnum(ProfileClass)
  profileClass?: ProfileClass;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  serviceProviderName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  profileName?: string;

  @ApiPropertyOptional({ example: '22210' })
  @IsOptional()
  @IsString()
  @Matches(/^\d{5,6}$/)
  mccMnc?: string;

  @ApiPropertyOptional({ example: 'IT' })
  @IsOptional()
  @IsString()
  @Length(2, 2)
  isoCountryCode?: string;
}

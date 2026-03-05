import { Controller, Get, Post, Body, Param, Delete, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';

@ApiTags('Profiles')
@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new eSIM profile (allocate ICCID on SM-DP+)' })
  @ApiResponse({ status: 201, description: 'Profile created' })
  @ApiResponse({ status: 409, description: 'ICCID already exists' })
  create(@Body() dto: CreateProfileDto) {
    return this.profilesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all profiles' })
  findAll() {
    return this.profilesService.findAll();
  }

  @Get(':iccid')
  @ApiOperation({ summary: 'Get a profile by ICCID' })
  @ApiParam({ name: 'iccid', description: 'ICCID (19-20 digits)' })
  findOne(@Param('iccid') iccid: string) {
    return this.profilesService.findByIccid(iccid);
  }

  @Delete(':iccid')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Soft-delete a profile (sets state to DELETED)' })
  remove(@Param('iccid') iccid: string) {
    return this.profilesService.delete(iccid);
  }
}

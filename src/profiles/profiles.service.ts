import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './profile.entity';
import { CreateProfileDto } from './dto/create-profile.dto';
import { ProfileState } from '../common/enums/profile-state.enum';

@Injectable()
export class ProfilesService {
  private readonly logger = new Logger(ProfilesService.name);

  constructor(
    @InjectRepository(Profile)
    private readonly profileRepo: Repository<Profile>,
  ) {}

  async create(dto: CreateProfileDto): Promise<Profile> {
    const existing = await this.profileRepo.findOne({ where: { iccid: dto.iccid } });
    if (existing) {
      throw new ConflictException(`Profile with ICCID ${dto.iccid} already exists`);
    }
    const profile = this.profileRepo.create(dto);
    this.logger.log(`Creating profile ICCID=${dto.iccid}`);
    return this.profileRepo.save(profile);
  }

  async findAll(): Promise<Profile[]> {
    return this.profileRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findByIccid(iccid: string): Promise<Profile> {
    const profile = await this.profileRepo.findOne({ where: { iccid } });
    if (!profile) throw new NotFoundException(`Profile ICCID=${iccid} not found`);
    return profile;
  }

  async findById(id: string): Promise<Profile> {
    const profile = await this.profileRepo.findOne({ where: { id } });
    if (!profile) throw new NotFoundException(`Profile id=${id} not found`);
    return profile;
  }

  async updateState(iccid: string, state: ProfileState): Promise<Profile> {
    const profile = await this.findByIccid(iccid);
    profile.state = state;
    this.logger.log(`Profile ICCID=${iccid} state → ${state}`);
    return this.profileRepo.save(profile);
  }

  async assignEid(iccid: string, eid: string): Promise<Profile> {
    const profile = await this.findByIccid(iccid);
    profile.eid = eid;
    return this.profileRepo.save(profile);
  }

  async delete(iccid: string): Promise<void> {
    const profile = await this.findByIccid(iccid);
    await this.updateState(iccid, ProfileState.DELETED);
    this.logger.warn(`Profile ICCID=${iccid} marked as DELETED`);
  }
}

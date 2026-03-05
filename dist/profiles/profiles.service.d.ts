import { Repository } from 'typeorm';
import { Profile } from './profile.entity';
import { CreateProfileDto } from './dto/create-profile.dto';
import { ProfileState } from '../common/enums/profile-state.enum';
export declare class ProfilesService {
    private readonly profileRepo;
    private readonly logger;
    constructor(profileRepo: Repository<Profile>);
    create(dto: CreateProfileDto): Promise<Profile>;
    findAll(): Promise<Profile[]>;
    findByIccid(iccid: string): Promise<Profile>;
    findById(id: string): Promise<Profile>;
    updateState(iccid: string, state: ProfileState): Promise<Profile>;
    assignEid(iccid: string, eid: string): Promise<Profile>;
    delete(iccid: string): Promise<void>;
}

import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create-profile.dto';
export declare class ProfilesController {
    private readonly profilesService;
    constructor(profilesService: ProfilesService);
    create(dto: CreateProfileDto): Promise<import("./profile.entity").Profile>;
    findAll(): Promise<import("./profile.entity").Profile[]>;
    findOne(iccid: string): Promise<import("./profile.entity").Profile>;
    remove(iccid: string): Promise<void>;
}

import { ProfileClass } from '../../common/enums/profile-state.enum';
export declare class CreateProfileDto {
    iccid: string;
    smdpAddress: string;
    matchingId?: string;
    profileClass?: ProfileClass;
    serviceProviderName?: string;
    profileName?: string;
    mccMnc?: string;
    isoCountryCode?: string;
}

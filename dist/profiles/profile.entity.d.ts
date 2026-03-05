import { ProfileState, ProfileClass } from '../common/enums/profile-state.enum';
export declare class Profile {
    id: string;
    iccid: string;
    eid: string;
    smdpAddress: string;
    matchingId: string;
    state: ProfileState;
    profileClass: ProfileClass;
    serviceProviderName: string;
    profileName: string;
    mccMnc: string;
    isoCountryCode: string;
    allowedVoip: boolean;
    createdAt: Date;
    updatedAt: Date;
}

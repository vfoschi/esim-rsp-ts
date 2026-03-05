import { OrderStatus } from '../common/enums/profile-state.enum';
import { Profile } from '../profiles/profile.entity';
export declare class Order {
    id: string;
    eid: string;
    iccid: string;
    profile: Profile;
    status: OrderStatus;
    transactionId: string;
    requester: string;
    errorReason: string;
    createdAt: Date;
    updatedAt: Date;
}

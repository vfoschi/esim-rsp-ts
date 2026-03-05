import { NotificationEvent } from '../common/enums/profile-state.enum';
export declare class Notification {
    id: string;
    iccid: string;
    seqNumber: number;
    event: NotificationEvent;
    notificationAddress: string;
    processed: boolean;
    retryCount: number;
    rawPayload: string;
    receivedAt: Date;
}

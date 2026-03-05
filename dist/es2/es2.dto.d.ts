export declare class Es2DownloadOrderDto {
    eid: string;
    iccid: string;
    requester?: string;
}
export declare class Es2ConfirmOrderDto {
    iccid: string;
    eid?: string;
    releaseFlag?: boolean;
}
export declare class Es2CancelOrderDto {
    iccid: string;
    cancelReason?: string;
}
export declare class Es2HandleNotificationDto {
    seqNumber: number;
    iccid: string;
    notificationAddress: string;
}

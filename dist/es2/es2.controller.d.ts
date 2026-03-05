import { Es2Service } from './es2.service';
import { Es2DownloadOrderDto, Es2ConfirmOrderDto, Es2CancelOrderDto, Es2HandleNotificationDto } from './es2.dto';
export declare class Es2Controller {
    private readonly es2Service;
    constructor(es2Service: Es2Service);
    downloadOrder(dto: Es2DownloadOrderDto): Promise<import("../orders/order.entity").Order>;
    confirmOrder(dto: Es2ConfirmOrderDto): Promise<import("../orders/order.entity").Order>;
    cancelOrder(dto: Es2CancelOrderDto): Promise<import("../orders/order.entity").Order>;
    handleNotification(dto: Es2HandleNotificationDto): Promise<import("../orders/notification.entity").Notification>;
    listOrders(): Promise<import("../orders/order.entity").Order[]>;
}

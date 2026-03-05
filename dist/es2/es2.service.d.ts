import { Repository } from 'typeorm';
import { Order } from '../orders/order.entity';
import { Notification } from '../orders/notification.entity';
import { ProfilesService } from '../profiles/profiles.service';
import { Es2DownloadOrderDto, Es2ConfirmOrderDto, Es2CancelOrderDto, Es2HandleNotificationDto } from './es2.dto';
export declare class Es2Service {
    private readonly orderRepo;
    private readonly notifRepo;
    private readonly profilesService;
    private readonly logger;
    constructor(orderRepo: Repository<Order>, notifRepo: Repository<Notification>, profilesService: ProfilesService);
    downloadOrder(dto: Es2DownloadOrderDto): Promise<Order>;
    confirmOrder(dto: Es2ConfirmOrderDto): Promise<Order>;
    cancelOrder(dto: Es2CancelOrderDto): Promise<Order>;
    handleNotification(dto: Es2HandleNotificationDto): Promise<Notification>;
    listOrders(): Promise<Order[]>;
}

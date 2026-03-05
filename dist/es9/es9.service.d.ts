import { Repository } from 'typeorm';
import { Order } from '../orders/order.entity';
import { ProfilesService } from '../profiles/profiles.service';
import { Es9InitiateAuthDto, Es9AuthenticateClientDto, Es9GetBppDto } from './es9.dto';
export declare class Es9Service {
    private readonly orderRepo;
    private readonly profilesService;
    private readonly logger;
    private readonly authSessions;
    constructor(orderRepo: Repository<Order>, profilesService: ProfilesService);
    initiateAuthentication(dto: Es9InitiateAuthDto): Promise<object>;
    authenticateClient(dto: Es9AuthenticateClientDto): Promise<object>;
    getBoundProfilePackage(dto: Es9GetBppDto): Promise<object>;
}

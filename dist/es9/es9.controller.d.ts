import { Es9Service } from './es9.service';
import { Es9InitiateAuthDto, Es9AuthenticateClientDto, Es9GetBppDto } from './es9.dto';
export declare class Es9Controller {
    private readonly es9Service;
    constructor(es9Service: Es9Service);
    initiateAuthentication(dto: Es9InitiateAuthDto): Promise<object>;
    authenticateClient(dto: Es9AuthenticateClientDto): Promise<object>;
    getBoundProfilePackage(dto: Es9GetBppDto): Promise<object>;
}

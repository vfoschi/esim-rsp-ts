export declare class Es9InitiateAuthDto {
    eid: string;
    euiccChallenge: string;
    euiccInfo1: string;
    activationCode?: string;
}
export declare class Es9AuthenticateClientDto {
    transactionId: string;
    authenticatedEuiccInfo2: string;
    euiccSignature: string;
}
export declare class Es9GetBppDto {
    transactionId: string;
    prepareDownloadResponse: string;
}

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
            };
            cookies:{
                accessToken?:string;
            }
        }
    }
}

export {};
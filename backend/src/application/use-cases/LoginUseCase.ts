import type { LoginDto } from "@/application/dto/LoginDto";
import type { IUserRepository } from "@/domain/repositories/IUserRepository";
import type { IPasswordComparer } from "@/application/interfaces/IPasswordComparer";
import { AppError } from "@/application/errors/AppError";
import type { ITokenService } from "@/application/interfaces/ITokenService";

export class LoginUseCase{
    constructor(
        private readonly userRepository:IUserRepository,
        private readonly passwordComparer:IPasswordComparer,
        private readonly tokenService:ITokenService,
    ){};

    async execute(data:LoginDto):Promise<string>{
        const user = await this.userRepository.findByEmail(
            data.email
        );

        if(!user){
            throw new AppError(
                "Invalid Credentials",
                401
            );
        };

        const isValid = await this.passwordComparer.compare(
            data.password,
            user.password,
        );

        if(!isValid){
            throw new AppError(
                "Invalid credentials",
                401
            )
        }

        return this.tokenService.generate(
            user.id
        )
    }
}
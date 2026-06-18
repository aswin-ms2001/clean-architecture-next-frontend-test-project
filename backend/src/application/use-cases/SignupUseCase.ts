import {type SignupDto } from "@/application/dto/SignupDto";
import {type IUserRepository } from "@/domain/repositories/IUserRepository";
import {type IPasswordHasher } from "@/application/interfaces/IPasswordHasher";
import {type IIdGenerator } from "@/application/interfaces/IIdGenerator";
import { AppError } from "@/application/errors/AppError";
import { User } from "@/domain/entities/User";


export class SignupUseCase{
    constructor(
        private readonly userRepository:IUserRepository,
        private readonly passwordHasher:IPasswordHasher,
        private readonly idGenerator:IIdGenerator
    ){
        
    };
    async execute(data:SignupDto):Promise<void>{
        const existingUser = await this.userRepository.findByEmail(
            data.email
        );

        if(existingUser){
            throw new AppError(
                "User already exists",
                409
            )
        };

        const hashedPassword = await this.passwordHasher.hash(
            data.password
        );

        const user = new User(
            this.idGenerator.generate(),
            data.name,
            data.email,
            hashedPassword
        );

        await this.userRepository.create(user);


    }
}
import { Controller, Inject, Logger } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Mongoose } from "mongoose";
import { SignInService } from "src/auth/application/service/sign-in/sign-in-service.application";
import { SignUpService } from "src/auth/application/service/sign-up/sign-up-service.application";
import { SignInEntryController } from "./dto/sign-in/sign-in-entry-dto";
import { SignUpEntryController } from "./dto/sign-up/sign-up-entry-dto";
import { IEncryptor, IJWTGenerator, BcryptEncryptor, UUIDGenerator, JWTGenerator, IUUIDGenerator } from "_libs/core";
import { IAccountRepository } from "src/account/application/repository-interface/account-repository.interface";
import { OdmAccountRepository } from "src/account/infraestructure/repository/odm-repository/odm-repository-account";
import { MessagePattern, Payload } from "@nestjs/microservices";

@Controller()
export class AuthController {

    private readonly accountRepo: IAccountRepository
    private readonly encryptor: IEncryptor
    private readonly idGen: IUUIDGenerator
    private readonly jwtGen: IJWTGenerator
    private readonly logger = new Logger('AUTH-MS')

    constructor(
        @Inject('NoSQL') mongo: Mongoose,
        private jwtService: JwtService
    ) {
        this.accountRepo = new OdmAccountRepository( mongo )
        this.encryptor = new BcryptEncryptor()
        this.idGen = new UUIDGenerator()
        this.jwtGen = new JWTGenerator( jwtService )
    }

    @MessagePattern('auth.signin.user')
    async signInUser( @Payload() entry: SignInEntryController ) {
        this.logger.log( '[RPC]: SIGNIN - '+ entry.email )
        const service = new SignInService(
            this.accountRepo,
            this.encryptor,
            this.jwtGen,
        )
        const result = await service.execute({ ...entry })
        if (!result.isSuccess()) throw result.Error
        return result.Value
    }

    @MessagePattern('auth.signup.user')
    async signUpUser( @Payload() entry: SignUpEntryController ) {
        this.logger.log( '[RPC]: SIGNUP - '+ entry.email )
        const service = new SignUpService(
            this.accountRepo,
            this.encryptor,
            this.idGen
        )            
        const result = await service.execute({ ...entry })
        if (!result.isSuccess()) throw result.Error
        return result.Value
    }

    @MessagePattern('auth.verifytoken.user')
    async verifyToken( @Payload() token: string ) {
        this.logger.log( '[RPC]: VERIFYTOKEN - ', token )
        const jwt = await this.jwtService.verifyAsync( token, { secret: 'secret-token-jwt' })
        const account = await this.accountRepo.findById( jwt.id ) 
        if (!account.isSuccess()) throw new Error('user not exists')
        const value = account.Value
        return {
            id: value.id,
            email: value.email,
        }
    }
    
}
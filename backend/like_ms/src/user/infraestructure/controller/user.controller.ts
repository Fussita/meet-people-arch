import { Controller, Inject, Logger } from "@nestjs/common";
import { MessagePattern, Payload } from "@nestjs/microservices";
import { Mongoose } from "mongoose";
import { IUserRepository } from "src/user/application/repository-interface/user-repository.interface";
import { OdmUserRepository } from "../repository/odm-user-repository";
import { CreateUserEntryController } from "./dto/create-user/create-user-entry";
import { GetManyUserEntryController } from "./dto/get-many-user/get-many-user-entry";
import { GetProfileEntryController } from "./dto/get-profile/get-profile-entry";

@Controller()
export class UserController {

    private readonly logger = new Logger('LIKE-MS')
    private readonly userRepo: IUserRepository

    constructor(
        @Inject('NoSQL') mongo: Mongoose
    ) {
        this.userRepo = new OdmUserRepository( mongo )
    }

    @MessagePattern('user.init')
    async initUser( @Payload() entry: CreateUserEntryController ) { 
        this.logger.log('[RPC] USERINIT - ', entry.userId)
        const result = await this.userRepo.saveUser({
            id: entry.userId,
            name: '',
            age: 0,
            gender: 'none',
            genderPreference: 'none',
            description: '',
            image: [],
            dislikedUser: [],
            likedUser: [],
            matchedUser: []        
        })
        if ( !result.isSuccess() ) throw result.Error
        return entry
    }

    @MessagePattern('like.user.getmany')
    async getManyUsers( @Payload() entry: GetManyUserEntryController ) { 
        this.logger.log('[RPC] GETMANY - ', entry.userId)
        const user = await this.userRepo.findById( entry.userId )
        if ( !user.isSuccess() ) throw user.Error
        const userValue = user.Value
        const query = (await this.userRepo.findMany(userValue, { page: parseInt(entry.page), perPage: parseInt(entry.perPage) } )).Value
        return query.map( e => {
            return {
                id: e.id,
                name: e.name,
                age: e.age,
                gender: e.gender,
                genderPreference: e.genderPreference,
                description: e.description,
                image: e.image
            }
        } )
    }

    @MessagePattern('like.user.getmatches')
    async getManyMatches( @Payload() entry: GetManyUserEntryController ) { 
        this.logger.log('[RPC] GETMATCHES - ', entry.userId)
        const user = await this.userRepo.findById( entry.userId )
        if ( !user.isSuccess() ) throw user.Error
        const userValue = user.Value
        const query = (await this.userRepo.findManyMatches(userValue, { page: parseInt(entry.page), perPage: parseInt(entry.perPage) } )).Value
        return query.map( e => {
            return {
                id: e.id,
                name: e.name,
                age: e.age,
                gender: e.gender,
                genderPreference: e.genderPreference,
                description: e.description,
                image: e.image
            }
        } )
    }

    @MessagePattern('like.user.getprofile')
    async getProfile( @Payload() entry: GetProfileEntryController ) { 
        this.logger.log('[RPC] GETPROFILE - ', entry.userId)
        const result = await this.userRepo.findById(entry.userId)
        if (!result.isSuccess()) throw result.Error
        const value = result.Value
        return {
            name: value.name,
            age: value.age,
            gender: value.gender,
            genderPreference: value.genderPreference,
            description: value.description,
            image: value.image,
            dislikedUser: value.dislikedUser,
            likedUser: value.likedUser,
            matchedUser: value.matchedUser
        }
    }

}
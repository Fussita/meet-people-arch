import { IService, Result } from "_libs/core";
import { CreateLikeEntry } from "./dto/create-like-entry";
import { CreateLikeResponse } from "./dto/create-like-response";
import { IUserRepository } from "src/user/application/repository-interface/user-repository.interface";

export class CreateLikeService implements IService<CreateLikeEntry, CreateLikeResponse> {
    
    constructor(
        private readonly userRepo: IUserRepository,
    ) {}

    async execute(data: CreateLikeEntry): Promise<Result<CreateLikeResponse>> {
        const resultUser = await this.userRepo.findById(data.userId)
        const resultLikedUser = await this.userRepo.findById(data.likedUserId)
        var match = false

        if ( !resultUser.isSuccess() ) throw new Error('user not found')
        if ( !resultLikedUser.isSuccess() ) throw new Error('user to dislike not found')

        const user = resultUser.Value
        const likedUser = resultLikedUser.Value

        if ( user.likedUser.includes(likedUser.id) ) throw new Error('user already liked')
        
        if ( likedUser.likedUser.includes(user.id) ) {
            match = true
            user.matchedUser.push( likedUser.id )
            likedUser.matchedUser.push( user.id )
        }

        user.likedUser.push( likedUser.id )
        const saveUser = await this.userRepo.updateUser( user )
        if ( !saveUser.isSuccess() ) throw saveUser.Error
        const saveLikedUser = await this.userRepo.updateUser( likedUser )
        if ( !saveLikedUser.isSuccess() ) throw saveLikedUser.Error
        
        return Result.success({
            user: {
                id: user.id,
                description: user.description,
                image: user.image,
                gender: user.gender,
                name: user.name
            },
            likedUser: {
                id: likedUser.id,
                description: likedUser.description,
                image: likedUser.image,
                gender: likedUser.gender,
                name: likedUser.name
            },
            match: match
        })    
    }

}
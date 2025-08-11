import { IService, Result } from "_libs/core";
import { CreateDislikeEntry } from "./dto/create-dislike-entry";
import { CreateDislikeResponse } from "./dto/create-dislike-response";
import { IUserRepository } from "src/user/application/repository-interface/user-repository.interface";

export class CreateDislikeService implements IService<CreateDislikeEntry, CreateDislikeResponse> {
    
    constructor(
        private readonly userRepo: IUserRepository
    ) {}

    async execute(data: CreateDislikeEntry): Promise<Result<CreateDislikeResponse>> {
        const resultUser = await this.userRepo.findById(data.userId)
        const resultDislikedUser = await this.userRepo.findById(data.dislikedUserId)
        var match = false

        if ( !resultUser.isSuccess() ) throw new Error('user not found')
        if ( !resultDislikedUser.isSuccess() ) throw new Error('user to dislike not found')

        const user = resultUser.Value
        const dislikedUser = resultDislikedUser.Value

        if ( user.dislikedUser.includes(dislikedUser.id) ) throw new Error('user already disliked')

        user.dislikedUser.push( dislikedUser.id )
        const saveUser = await this.userRepo.updateUser( user )
        if ( !saveUser.isSuccess() ) throw saveUser.Error
        const saveLikedUser = await this.userRepo.updateUser( dislikedUser )
        if ( !saveLikedUser.isSuccess() ) throw saveLikedUser.Error
        
        return Result.success({
            userId: user.id,
            dislikedUserId: dislikedUser.id
        })    
    }

}
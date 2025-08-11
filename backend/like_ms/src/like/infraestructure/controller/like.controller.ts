import { Controller, Inject, Logger } from "@nestjs/common";
import { MessagePattern, Payload } from "@nestjs/microservices";
import { Mongoose } from "mongoose";
import { CreateLikeEntryController } from "./dto/create-like/create-like-entry";
import { CreateLikeService } from "src/like/application/service/create-like/create-like-service";
import { AMQPPublisher } from "src/amqp/publish-suscribe/amqp-publisher";
import { AMQPExchange } from "src/amqp/publish-suscribe/_model/amqp-exchange";
import { CreateDislikeEntryController } from "./dto/create-dislike/create-dislike-entry";
import { CreateDislikeService } from "src/like/application/service/create-dislike/create-dislike-service";
import { MatchAMQP } from "src/amqp/dto/match-dto";
import { OdmUserRepository } from "src/user/infraestructure/repository/odm-user-repository";
import { IUserRepository } from "src/user/application/repository-interface/user-repository.interface";

@Controller()
export class LikeController {

    private readonly logger = new Logger('LIKE-MS')
    private readonly userRepo: IUserRepository
    private readonly mssgPublisher: AMQPPublisher
    private readonly matchExchange: AMQPExchange = { name: 'match_exchange', type: 'direct' }

    constructor(
        @Inject('NoSQL') mongo: Mongoose
    ) {
        this.userRepo = new OdmUserRepository( mongo )
        this.mssgPublisher = new AMQPPublisher()
        setTimeout( () => {
            this.mssgPublisher.buildExchange( this.matchExchange )
            this.logger.log('RABBIT RUNNING')
        }, 1000 )
    }

    @MessagePattern('like.like.user')
    async createLike( @Payload() entry: CreateLikeEntryController ) {
        this.logger.log( '[RPC] LIKE - ', entry )
        const service = new CreateLikeService( this.userRepo, )
        const result = await service.execute({ ...entry })
        if (!result.isSuccess()) throw result.Error
        const value = result.Value
        if ( value.match )
            this.mssgPublisher.publishExchange<MatchAMQP>( this.matchExchange, {
                user: value.user,
                likedUser: value.likedUser
            })
        return entry
    }

    @MessagePattern('like.dislike.user')
    async createDislike( @Payload() entry: CreateDislikeEntryController ) {
        this.logger.log( '[RPC] DISLIKE - ', entry )
        const service = new CreateDislikeService( this.userRepo )
        const result = await service.execute({ ...entry })
        if (!result.isSuccess()) throw result.Error
        return result.Value
    }

}
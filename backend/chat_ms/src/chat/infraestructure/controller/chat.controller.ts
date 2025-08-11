import { Controller, Inject, Logger } from "@nestjs/common";
import { MessagePattern, Payload } from "@nestjs/microservices";
import { Mongoose } from "mongoose";
import { AMQPExchange } from "src/amqp/publish-suscribe/_model/amqp-exchange";
import { AMQPQueue } from "src/amqp/publish-suscribe/_model/amqp-queue";
import { AMQPConsumer } from "src/amqp/publish-suscribe/amqp-consumer";
import { GetManyChatsEntryController } from "./dto/get-many-chats/get-many-chats-entry";
import { GetManyMessagesEntryController } from "./dto/get-many-messages/get-many-messages-entry";
import { CreateChatEntryController } from "./dto/create-chat/create-chat-entry";
import { IChatRepository } from "src/chat/application/repository-interface/chat-repository.interface";
import { OdmChatRepository } from "../repository/odm-chat-repository";
import { IUUIDGenerator, UUIDGenerator } from "_libs/core";
import { CreateMessageEntryController } from "./dto/create-message/create-message-entry";
import { CreateMessageService } from "src/chat/application/service/create-message/create-message-service";

@Controller()
export class ChatController {

    private readonly logger = new Logger('CHAT-MS')
    private consumer: AMQPConsumer
    private readonly messageExchange: AMQPExchange = { name: 'message_exchange', type: 'direct' }
    private readonly messageQueue: AMQPQueue = { name: 'message_queue', exchange: this.messageExchange }      
    private readonly chatCreationExchange: AMQPExchange = { name: 'chat_creation_exchange', type: 'direct' }
    private readonly chatCreationQueue: AMQPQueue = { name: 'chat_creation_queue', exchange: this.chatCreationExchange }      
    private readonly chatRepository: IChatRepository
    private readonly uuidGen: IUUIDGenerator

    constructor(
        @Inject('NoSQL') mongo: Mongoose
    ) {
        this.chatRepository = new OdmChatRepository( mongo )
        this.consumer = new AMQPConsumer()
        this.uuidGen = new UUIDGenerator()
        setTimeout( async () => {
            await this.consumer.buildQueue(this.chatCreationQueue)
            await this.consumer.buildQueue(this.messageQueue)
            await this.consumer.consume<any>( 
                this.chatCreationQueue, 
                async (entry: CreateChatEntryController) => {
                    this.createChat(entry)
                    return
                }
            )
            await this.consumer.consume<any>( 
                this.messageQueue, 
                async (entry: CreateMessageEntryController) => {
                    this.createMessage(entry)
                    return
                }
            )
            this.logger.log('RABBIT RUNNING')
        }, 1000 )
    }

    async createMessage( entry: CreateMessageEntryController ) { 
        this.logger.log( '[RPC] CREATE MESSAGE - ')
        const service = new CreateMessageService(
            this.chatRepository,
            this.uuidGen
        )
        await service.execute(entry)
        
    }

    // @MessagePattern('chat.createchat') // THIS FOR CHAT-CREATION LIKE WHATSAPP
    async createChat( entry: CreateChatEntryController ) { // @Payload() entry: CreateChatEntryController 
        this.logger.log( '[RPC] CREATE CHAT - ')
        if ( entry.user.length != 0 )
            await this.chatRepository.saveChat({
                id: await this.uuidGen.generate(),
                user: entry.user,
                message: []        
            })
    }

    @MessagePattern('chat.getmanychats')
    async getManyChats( @Payload() entry: GetManyChatsEntryController ) {
        this.logger.log( '[RPC] GET CHATS - ')
        const result = await this.chatRepository.findManyChatByUser( 
            entry.userId,
            { page: entry.page, perPage: entry.perPage } 
        )
        return result.Value
    }
    
    @MessagePattern('chat.getmanymessages')
    async getManyMessages( @Payload() entry: GetManyMessagesEntryController ) {
        this.logger.log( '[RPC] GET MESSAGES - ')
        return await this.chatRepository.findManyMessageByChat( 
            entry.chatId,
            { page: entry.page, perPage: entry.perPage } 
        )
    }

}
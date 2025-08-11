import { Pagination, Result } from "_libs/core";
import { Model, Mongoose } from "mongoose";
import { OdmChat, OdmChatSchema } from "../entity/odm-chat";
import { IChatRepository } from "src/chat/application/repository-interface/chat-repository.interface";
import { ChatModel } from "src/chat/application/entity-model/chat-model";
import { MessageModel } from "src/chat/application/entity-model/message-model";

export class OdmChatRepository implements IChatRepository {
    
    private readonly model: Model<OdmChat>

    constructor( mongoose: Mongoose ) { 
        this.model = mongoose.model<OdmChat>('OdmChat', OdmChatSchema)
    }

    async saveChat(entry: ChatModel): Promise<Result<ChatModel>> {
        try {
            const odm = new this.model(entry)
            await this.model.create( odm )
            return Result.success( entry )
        } catch (e) {
            return Result.fail( e )
        }
    }
    
    async updateChat(entry: ChatModel): Promise<Result<ChatModel>> {
        const resultFind = await this.model.findOne( { id: entry.id } )
        try {
            await resultFind.updateOne( entry )
            return Result.success( entry ) 
        } catch (e) {
            return Result.fail( e )
        }
    }
    
    async findChatById(id: string): Promise<Result<ChatModel>> {
        const odm = await this.model.findOne( { id: id } )
        if ( !odm ) return Result.fail(new Error('Chat not found'))
        return Result.success( odm )
    }
    
    async findManyChatByUser(userId: string, pag: Pagination): Promise<Result<ChatModel[]>> {
        const result = await this.model.find(
            {
            user: { $elemMatch: { $eq: userId } },
            }, {}, { skip: 0, limit: 10 }
        )
        const map = []       
        result.forEach( e => {
            map.push( {
                user: e.user,
                id: e.id,
                message: e.message
            } )
        } )
        return Result.success(map)
    }
    
    async findManyMessageByChat(chatId: string, pag: Pagination): Promise<Result<MessageModel[]>> {
        const result = await this.model.find({ id: chatId }, { skip: pag.page, limit: pag.perPage }) 
        const message = []
        result.forEach( e => message.push(e.message) )
        return Result.success(message)
    }
}
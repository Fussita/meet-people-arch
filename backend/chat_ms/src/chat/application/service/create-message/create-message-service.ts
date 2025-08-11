import { IService, IUUIDGenerator, Result } from "_libs/core";
import { CreateMessageEntry } from "./dto/create-message-entry";
import { CreateMessageResponse } from "./dto/create-message-response";
import { IChatRepository } from "../../repository-interface/chat-repository.interface";

export class CreateMessageService implements IService<CreateMessageEntry, CreateMessageResponse> {
    
    constructor(
        private readonly chatRepo: IChatRepository,
        private readonly uuidGen: IUUIDGenerator
    ) {}
    
    async execute(data: CreateMessageEntry): Promise<Result<CreateMessageResponse>> {
        const findChat = await this.chatRepo.findChatById(data.chatId)
        if (!findChat.isSuccess()) throw new Error('chat not found')
        const valueChat = findChat.Value
        const msgId = this.uuidGen.generate()
        valueChat.message.push({
            senderId: data.senderId,
            content: data.content,
            date: data.date,
            id: msgId
        })
        const result = await this.chatRepo.updateChat(valueChat)
        if ( !result.isSuccess() ) throw result.Error
        return Result.success({ id: msgId })
    }

}
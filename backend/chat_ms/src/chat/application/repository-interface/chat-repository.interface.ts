import { Pagination, Result } from "_libs/core"
import { ChatModel } from "../entity-model/chat-model"
import { MessageModel } from "../entity-model/message-model"

export interface IChatRepository {
  saveChat(entry: ChatModel): Promise<Result<ChatModel>>
  updateChat(entry: ChatModel): Promise<Result<ChatModel>>
  findChatById(id: string): Promise<Result<ChatModel>>
  findManyChatByUser(userId: string, pag: Pagination): Promise<Result<ChatModel[]>>
  findManyMessageByChat(chatId: string, pag: Pagination): Promise<Result<MessageModel[]>>
}


import { MessageModel } from "./message-model"

export interface ChatModel {
    id: string
    user: string[]
    message: MessageModel[]
}

import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import { Document } from "mongoose"
import { MessageModel } from "src/chat/application/entity-model/message-model"

@Schema() 
export class OdmChat extends Document {
    
    @Prop({ type: String, unique: true, required: true })
    id: string

    @Prop({ type: [String], required: true })
    user: string[]
        
    @Prop({ type: [{
        id: String,
        senderId: String,
        content: String,
        date: Date
    }], required: false }) 
    message: MessageModel[]

}

export const OdmChatSchema = SchemaFactory.createForClass( OdmChat )
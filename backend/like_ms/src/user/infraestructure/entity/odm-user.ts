import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import { Document } from "mongoose"

@Schema({ collection: 'user_like' })
export class OdmUser extends Document {
    
    @Prop({ type: String, unique: true, required: false })
    id: string

    @Prop({ type: [String], required: false })
    likedUser: string[]
    
    @Prop({ type: [String], required: false }) 
    dislikedUser: string[]
    
    @Prop({ type: [String], required: false }) 
    matchedUser: string[]
        
    @Prop({ type: String, required: false }) 
    name: string
    
    @Prop({ type: Number, required: false }) 
    age: number
    
    @Prop({ type: String, required: false, enum: ["male", "female", "none"] }) 
    gender: string

    @Prop({ type: String, required: false, enum: ["male", "female", "none", "both"] }) 
    genderPreference: string

    @Prop({ type: String, required: false }) 
    description: string

    @Prop({ type: [String], required: false, }) 
    image: string[]

}

export const OdmUserSchema = SchemaFactory.createForClass( OdmUser )
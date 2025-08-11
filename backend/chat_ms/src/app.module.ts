import { Module } from '@nestjs/common';
import { MongooseDataBaseProvider } from '_libs/core';
import { ChatController } from './chat/infraestructure/controller/chat.controller';

@Module({
  imports: [],
  controllers: [
    ChatController
  ],
  providers: [
    MongooseDataBaseProvider
  ],
})
export class AppModule {}

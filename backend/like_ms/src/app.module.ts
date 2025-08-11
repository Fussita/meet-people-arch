import { Module } from '@nestjs/common';
import { MongooseDataBaseProvider } from '_libs/core';
import { LikeController } from './like/infraestructure/controller/like.controller';
import { UserController } from './user/infraestructure/controller/user.controller';

@Module({
  imports: [],
  controllers: [
    LikeController,
    UserController
  ],
  providers: [
    MongooseDataBaseProvider
  ],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { JWTAuthGuard } from './auth/infraestructure/jwt/guard/jwt-auth.guard';
import { AuthController } from './auth/infraestructure/controller/auth.controller';
import { RMQModule } from './_common/transport/rmq.module';
import { LikeController } from './like/controller/like.controller';
import { ChatController } from './chat/controller/chat.controller';

@Module({
  imports: [
    RMQModule,
  ],
  controllers: [
    AuthController,
    LikeController,
    ChatController
  ],
  providers: [
    JWTAuthGuard
  ],
})
export class AppModule {}

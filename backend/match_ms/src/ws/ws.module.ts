import { Module } from '@nestjs/common';
import { ConnectionManager } from './infraestructure/service/connection-manager.service';
import { WsGateway } from './infraestructure/gateway/ws.gateway';

@Module({
  exports: [],
  imports: [],
  controllers: [],
  providers: [
    WsGateway, 
    ConnectionManager,
  ],
})
export class WsModule {}

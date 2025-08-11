import { Module } from '@nestjs/common';
import { ClientProviderOptions, ClientsModule, Transport } from '@nestjs/microservices';
import { envs } from 'src/config/envs';
  
@Module({
  imports: [
    ClientsModule.register([
      format( 'LIKE_CHANNEL', 'like_queue' ),
      format( 'AUTH_CHANNEL', 'auth_queue' ),
      format( 'CHAT_CHANNEL', 'chat_queue' ),
    ]),
  ],
  exports: [
    ClientsModule
  ],
})
export class RMQModule {}

function format ( providerName: string, queueName: string ): ClientProviderOptions {
  return {
    name: providerName,
    transport: Transport.RMQ,
    options: {
      urls: [ envs.rabbitmq_host ],
      queue: queueName, 
    }
  }
}
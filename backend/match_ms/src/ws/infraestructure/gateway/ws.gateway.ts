import { OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io'
import { AMQPExchange } from 'src/_core/publish-suscribe/_model/amqp-exchange';
import { AMQPQueue } from 'src/_core/publish-suscribe/_model/amqp-queue';
import { AMQPConsumer } from 'src/_core/publish-suscribe/amqp-consumer';
import { ConnectionManager } from '../service/connection-manager.service';
import { SendMatchEntryDto } from './dto/send-match-entry.dto';
import { SendMessageEntryDto } from './dto/send-message-entry.dto';
import { AMQPPublisher } from 'src/_core/publish-suscribe/amqp-publisher';
import { Logger } from '@nestjs/common';
import { UserConnection } from '../service/dto/user-connection.dto';

@WebSocketGateway({ cors: { origin: '*' } })
export class WsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  
  private consumer: AMQPConsumer
  private publisher: AMQPPublisher
  private readonly matchExchange: AMQPExchange = { name: 'match_exchange', type: 'direct' }
  private readonly matchQueue: AMQPQueue = { name: 'match_queue', exchange: this.matchExchange }
  private readonly messageExchange: AMQPExchange = { name: 'message_exchange', type: 'direct' }
  private readonly chatCreationExchange: AMQPExchange = { name: 'chat_creation_exchange', type: 'direct' }

  private readonly logger = new Logger('WEBSOCKET-MS')

  @WebSocketServer()
  public server: Server

  constructor( private readonly manager: ConnectionManager ) {
    this.consumer = new AMQPConsumer()
    this.publisher = new AMQPPublisher()

    setTimeout( async () => {
      await this.consumer.buildQueue( this.matchQueue )
      await this.consumer.consume<SendMatchEntryDto>( 
        this.matchQueue, 
        async (entry: SendMatchEntryDto) => {
            this.sendMatch( entry )
            return
          }
        )
      await this.publisher.buildExchange( this.messageExchange )
      await this.publisher.buildExchange( this.chatCreationExchange )
      this.logger.log('RABBIT RUNNING')
    }, 1000 )
  }

  async sendMatch( entry: SendMatchEntryDto ) {
    const matchA = await this.manager.findUserById( entry.likedUser.id )
    const matchB = await this.manager.findUserById( entry.user.id )
    if (matchA) matchA.socket.emit('match-notification', entry.user )
    if (matchB) matchB.socket.emit('match-notification', entry.likedUser )
    this.logger.log([entry.likedUser.id, entry.user.id])
    this.publisher.publishExchange<any>( 
      this.chatCreationExchange, {
        user: [entry.likedUser.id, entry.user.id]
    })
  }

  @SubscribeMessage('send-chat-message')
  async sendMessage( client: Socket, entry: SendMessageEntryDto ) {
    let users: { id: string, s: UserConnection }[] = []
    for (let i of entry.user) {
      const s = await this.manager.findUserById( i )
      if (s) users.push({ id: i, s: s })
    }
    
    for (let i of users) {
      i.s.socket.emit('receive-chat-message', entry )
    }
   
    this.publisher.publishExchange<any>( 
      this.messageExchange, {
        senderId: entry.senderId,
        content: entry.content,
        chatId: entry.chatId,
        date: new Date()
    })

  }

  async handleConnection(client: Socket) {
    const idUser = client.handshake.auth.userId
    console.log('connected: ', client.handshake.auth)
    const validate = await this.manager.validateUserById( idUser )
    if ( validate ) await this.manager.addUser({ id: idUser, socket: client })
  }
  
  async handleDisconnect(client: Socket) { 
    await this.manager.removeUserBySocketId(client.id) 
  }

}
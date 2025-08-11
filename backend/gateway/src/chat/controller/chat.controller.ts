import { Controller, Get, Inject, Logger, Param, Query, UseGuards } from "@nestjs/common";
import { ClientProxy, RpcException } from "@nestjs/microservices";
import { Pagination } from "_libs/core";
import { catchError } from "rxjs";
import { GetUser } from "src/auth/infraestructure/jwt/decorator/get-user-decorator.param";
import { JWTAuthGuard } from "src/auth/infraestructure/jwt/guard/jwt-auth.guard";

@Controller('chat')
export class ChatController {
  constructor(
    @Inject( 'CHAT_CHANNEL' ) private readonly client: ClientProxy
  ) {}

  private readonly logger = new Logger('GATEWAY')
  
  @Get('getmanychats')
  @UseGuards( JWTAuthGuard )
  getManyChats( @Query() pagination: Pagination, @GetUser() user: any ) {
    this.logger.log('[GET REQUEST]: GETCHATS - ', user.id)
    return this.client.send('chat.getmanychats', {
      userId: user.id,
      page: pagination.page,
      perPage: pagination.perPage
    }).pipe(
      catchError((error) => {
        throw new RpcException(error)
      }),
    )
  }

  @Get('getmanymessages/:id')
  @UseGuards( JWTAuthGuard )
  getManyMessages( @Param('id') chatId: string, @Query() pagination: Pagination, @GetUser() user: any ) {
    this.logger.log('[GET REQUEST]: GETMANYMESSAGES - ', user.id)
    return this.client.send('chat.getmanymessages', {
      chatId: chatId,
      page: pagination.page,
      perPage: pagination.perPage
    }).pipe(
      catchError((error) => {
        throw new RpcException(error)
      }),
    )
  }

}

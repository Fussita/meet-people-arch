import { Controller, Get, Inject, Logger, Param, Post, Query, UseGuards } from "@nestjs/common";
import { ClientProxy, RpcException } from "@nestjs/microservices";
import { Pagination } from "_libs/core";
import { catchError } from "rxjs";
import { GetUser } from "src/auth/infraestructure/jwt/decorator/get-user-decorator.param";
import { JWTAuthGuard } from "src/auth/infraestructure/jwt/guard/jwt-auth.guard";

@Controller('like')
export class LikeController {
  private readonly logger = new Logger('Gateway')

  constructor(
    @Inject( 'LIKE_CHANNEL' ) private readonly client: ClientProxy
  ) {}
  
  @Post('like/:id')
  @UseGuards( JWTAuthGuard )
  likeUser( @Param('id') likedUserId: string, @GetUser() user: any ) {
    this.logger.log('[POST REQUEST]: LIKE - ', user.id)
    return this.client.send('like.like.user', {
      userId: user.id,
      likedUserId: likedUserId
    }).pipe(
      catchError((error) => {
        throw new RpcException(error);
      }),
    )
  }

  @Post('dislike/:id')
  @UseGuards( JWTAuthGuard )
  dislikeUser( @Param('id') dislikedUserId: string, @GetUser() user: any ) {
    this.logger.log('[POST REQUEST]: DISLIKE - ', user.id)
    return this.client.send('like.dislike.user', {
      userId: user.id,
      dislikedUserId: dislikedUserId
    }).pipe(
      catchError((error) => {
        throw new RpcException(error);
      }),
    )
  }

  @Get('getmanymatches') 
  @UseGuards( JWTAuthGuard )
  getManyMatches( @Query() pagination: Pagination, @GetUser() user: any ) {
    this.logger.log('[GET REQUEST]: GETMANYMATCHES - ', user.id)
    return this.client.send('like.user.getmatches', {
      userId: user.id,
      page: pagination.page,
      perPage: pagination.perPage
    }).pipe(
      catchError((error) => {
        throw new RpcException(error);
      }),
    )
  }

  @Get('getmany')
  @UseGuards( JWTAuthGuard )
  getManyUser( @Query() pagination: Pagination, @GetUser() user: any ) {
    this.logger.log('[GET REQUEST]: GETMANY - ', user.id)
    return this.client.send('like.user.getmany', {
      userId: user.id,
      page: pagination.page,
      perPage: pagination.perPage
    }).pipe(
      catchError((error) => {
        throw new RpcException(error);
      }),
    )
  }

  @Get('getprofile')
  @UseGuards( JWTAuthGuard )
  getManyProfile( @GetUser() user: any ) {
    this.logger.log('[GET REQUEST]: GETPROFILE - ', user.id)
    return this.client.send('like.user.getprofile', { userId: user.id }).pipe(
      catchError((error) => {
        throw new RpcException(error);
      }),
    )
  }

}

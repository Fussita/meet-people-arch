import { Controller, Inject, Post, Body, UseGuards, Get, Logger } from "@nestjs/common";
import { ClientProxy, RpcException } from "@nestjs/microservices";
import { catchError, firstValueFrom } from "rxjs";
import { SignInEntryController } from "./dto/sign-in/sign-in-entry-dto";
import { SignUpEntryController } from "./dto/sign-up/sign-up-entry-dto";
import { JWTAuthGuard } from "../jwt/guard/jwt-auth.guard";

@Controller('auth')
export class AuthController {
  constructor(
    @Inject( 'LIKE_CHANNEL' ) private readonly likeClient: ClientProxy,
    @Inject( 'AUTH_CHANNEL' ) private readonly authClient: ClientProxy,
  ) {}

  private readonly logger = new Logger('GATEWAY')

  @Get('status')
  statusAuth() {
    return this.authClient.send('auth.status', {}).pipe(
      catchError((error) => {
        throw new RpcException(error)
      }),  
    )
  }

  @Post('sign-up')
  async registerUser(@Body() entry: SignUpEntryController) {
    this.logger.log('[POST REQUEST] SIGNUP - ', entry.email)
    const resultSignIn = await firstValueFrom( this.authClient.send('auth.signup.user', entry) )
    const resultLike = this.likeClient.send('user.init', resultSignIn )
    return resultLike
  }

  @Post('sign-in')
  loginUser(@Body() entry: SignInEntryController) {
    this.logger.log('[POST REQUEST]: SIGNIN - ', entry.email)
    return this.authClient.send('auth.signin.user', entry).pipe(
      catchError((error) => {
        throw new RpcException(error)
      }),
    )
  }

  @Get('verify-token')
  @UseGuards( JWTAuthGuard )
  verifyToken() {}
  
}

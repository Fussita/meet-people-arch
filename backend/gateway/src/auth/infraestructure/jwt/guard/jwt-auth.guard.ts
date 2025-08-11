import { Injectable, CanActivate, Inject, ExecutionContext, UnauthorizedException } from "@nestjs/common"
import { ClientProxy } from "@nestjs/microservices"
import { firstValueFrom } from "rxjs"

@Injectable()
export class JWTAuthGuard implements CanActivate {

  constructor(
    @Inject( 'AUTH_CHANNEL' ) private readonly client: ClientProxy, 
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest()       
    if ( !request.headers['authorization'] ) throw new UnauthorizedException() 
    
    const [type, token] = request.headers['authorization'].split(' ') ?? []
    if ( type != 'Bearer' || !token ) throw new UnauthorizedException()                           
      try {
      const result = await firstValueFrom(
        this.client.send('auth.verifytoken.user', token)
      )
      request['user'] = result
    } catch { throw new UnauthorizedException() }
    return true
  }  
}

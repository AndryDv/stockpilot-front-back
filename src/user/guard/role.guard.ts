import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { Observable } from "rxjs";

@Injectable()
export class RoleGuard implements CanActivate {
    constructor(
        private reflector: Reflector,
        private jwtService: JwtService
    ){}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const getRole = this.reflector.getAllAndOverride("roles", [context.getHandler(), context.getClass()])
        if(!getRole) return true

        const req = context.switchToHttp().getRequest()
        const token = req.headers["authorization"] //brearer zerazerazerzaerazerza

        try{
            if(!token) throw new UnauthorizedException("pas de token");
            const validationToken = this.jwtService.verify(token.split(" ")[1], {secret: process.env.JWT_SECRET})
            const res = getRole.some((data:string) => validationToken.role.includes(data))
            return res
        }
        catch(error){
            throw new UnauthorizedException()
        }
    }
}
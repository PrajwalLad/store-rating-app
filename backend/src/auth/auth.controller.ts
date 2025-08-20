import { Body, Controller, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { AuthGuard } from "@nestjs/passport";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('signup')
    signup(@Body() createUserDto: CreateUserDto){
        const user = this.authService.signup(createUserDto);
        return this.authService.login(createUserDto.email, createUserDto.password);
    }

    @Post('login')
    login(@Body() body: {email: string, password: string}){
        return this.authService.login(body.email, body.password)
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('logout')
    logout() {
        return { message: 'Logout successful' };
    }

    @UseGuards(AuthGuard('jwt'))
    @Patch('update-password')
    updatePassword(
        @Req() req,
        @Body() body: {oldPassword: string, newPassword: string}
    ) {
        const userId = req.user.id;
        return this.authService.updatePassword(userId, body.oldPassword, body.newPassword)
    }
}
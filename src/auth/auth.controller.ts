import {
  Body,
  Controller, Get,
  HttpCode,
  Post,
  Req,
  Res,
  UnauthorizedException, UseGuards,
  UsePipes,
  ValidationPipe
} from '@nestjs/common'
import { AuthService } from './auth.service';
import type { Response } from 'express'
import type { AuthDto } from './dto/auth.dto'
import { AuthGuard } from '@nestjs/passport'
import * as process from 'node:process'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UsePipes(new ValidationPipe())
  @HttpCode(200)
  @Post('login')
  async login(@Body() dto: AuthDto, @Res({passthrough: true}) res: Response ) {
    const { refreshToken, ...response } = await this.authService.login(dto)

    this.authService.addRefreshTokenToResponse(res, refreshToken)

    return response
  }

  @UsePipes(new ValidationPipe())
  @HttpCode(200)
  @Post('register')
  async register(@Body() dto: AuthDto, @Res({passthrough: true}) res: Response) {
    const { refreshToken, ...response } = await this.authService.register(dto)

    this.authService.addRefreshTokenToResponse(res, refreshToken)

    return response
  }

  @UsePipes(new ValidationPipe())
  @HttpCode(200)
  @Post('login/access-token')
  async getNewTokens(@Req() req: Request, @Res({passthrough: true}) res: Response) {
    const refreshTokenFromCookies = (req as Request & { cookies: Record<string, string> })
      .cookies[this.authService.REFRESH_TOKEN_NAME];

    if(!refreshTokenFromCookies) {
      this.authService.removeRefreshTokenFromResponse(res)
      throw new UnauthorizedException('Refresh токен не прошел')
    }

    const { refreshToken, ...response } = await this.authService.getNewToken(refreshTokenFromCookies)

    this.authService.addRefreshTokenToResponse(res, refreshToken)

    return response
  }

  @HttpCode(200)
  @Post("logout")
  async logout(@Res({passthrough: true}) res: Response) {
    this.authService.removeRefreshTokenFromResponse(res)
    return true
  }

  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleLogin(@Req() req) {

  }

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async googleLoginCallback(@Req() req: any, @Res({ passthrough: true }) res: Response) {
    const { refreshToken, ...response } = await this.authService.validateOAuthLogin(req)

    this.authService.addRefreshTokenToResponse(res, refreshToken)

    return res.redirect(
      `${process.env.CLIENT_URL}/dashboard?accessToken=${response.accessToken}`
    )
  }

  @Get('yandex')
  @UseGuards(AuthGuard('yandex'))
  async yandexLogin(@Req() req) {

  }

  @Get('yandex/callback')
  @UseGuards(AuthGuard('yandex'))
  async yandexLoginCallback(@Req() req: any, @Res({ passthrough: true }) res: Response) {
    const { refreshToken, ...response } = await this.authService.validateOAuthLogin(req)

    this.authService.addRefreshTokenToResponse(res, refreshToken)

    return res.redirect(
      `${process.env.CLIENT_URL}/dashboard?accessToken=${response.accessToken}`
    )
  }
}

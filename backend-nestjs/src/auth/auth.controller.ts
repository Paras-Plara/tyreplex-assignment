import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('send-otp')
  sendOtp(@Body('mobile') mobile: string) {
    return this.authService.generateOtp(mobile);
  }

  @Post('verify-otp')
  verifyOtp(@Body() dto: { mobile: string; otp: string }) {
    return this.authService.verifyOtp(dto.mobile, dto.otp);
  }
}

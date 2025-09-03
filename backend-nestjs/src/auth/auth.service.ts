import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RedisService } from './redis.service';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private redis: RedisService,
  ) {}

  async generateOtp(mobile: string) {
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    await this.redis.set(`otp:${mobile}`, otp, 300);
    console.log(`OTP for ${mobile}: ${otp}`);
    return { message: 'OTP sent (check console)' };
  }

  async verifyOtp(mobile: string, otp: string) {
    const storedOtp = await this.redis.get(`otp:${mobile}`);
    if (storedOtp !== otp) throw new UnauthorizedException('Invalid OTP');
    await this.redis.del(`otp:${mobile}`);
    const token = this.jwtService.sign({ mobile });
    return { token };
  }
}

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { timingSafeEqual } from 'crypto';

const safeEqual = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

@Injectable()
export class AuthService {
  constructor(private readonly config: ConfigService, private readonly jwt: JwtService) {}

  async login(email: string, password: string) {
    const okEmail = safeEqual(email, this.config.getOrThrow<string>('ADMIN_EMAIL'));
    const okPass = safeEqual(password, this.config.getOrThrow<string>('ADMIN_PASSWORD'));
    if (!okEmail || !okPass) throw new UnauthorizedException('Wrong email or password');
    return { accessToken: await this.jwt.signAsync({ sub: 'admin', role: 'admin' }) };
  }
}

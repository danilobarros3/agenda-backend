import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';

export interface ILoginDto {
  email: string;
  password: string;
}

export interface ILoginResponse {
  access_token: string;
  user: {
    id: string;
    name: string;
  };
}

export interface IResetPasswordDto {
  email: string;
  newPassword: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: ILoginDto): Promise<ILoginResponse> {
    const { email, password } = loginDto;

    if (!email || !password) {
      throw new BadRequestException('E-mail e senha são obrigatórios');
    }

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const payload = { 
      sub: user.id, 
      name: user.name,
    };
    
    const access_token = this.jwtService.sign(payload);

    await this.prisma.tokenAuth.create({
      data: {
        token: access_token,
        userId: user.id as number,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });

    return {
      access_token,
      user: {
        id: user.id.toString(),
        name: user.name,
      },
    };
  }

  async logout(token: string): Promise<{ message: string }> {
    const existingToken = await this.prisma.tokenAuth.findUnique({
      where: { token },
    });

    if (!existingToken) {
      throw new UnauthorizedException('Token inválido ou já foi removido');
    }

    await this.prisma.tokenAuth.delete({
      where: { token },
    });

    return { message: 'Logout realizado com sucesso' };
  }
  
}

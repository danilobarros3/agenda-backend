import { Injectable, BadRequestException, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

export interface ICreateUserDto {
  name: string;
  email: string;
  password: string;
}

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async createUser(user: ICreateUserDto): Promise<{ message: string }> {
    try {
      const missingFields: string[] = [];
      if (!user.email) missingFields.push('E-mail');
      if (!user.name) missingFields.push('Nome');
      if (!user.password) missingFields.push('Senha');

      if (missingFields.length > 0) {
        throw new BadRequestException(`Campo obrigatório ausente: ${missingFields.join(', ')}`);
      }

      if (user.password.length < 6) {
        throw new BadRequestException('Senha deve ter pelo menos 6 caracteres');
      }

      const existingUser = await this.prisma.user.findUnique({
        where: { email: user.email },
      });

      if (existingUser) {
        throw new ConflictException('E-mail já cadastrado');
      }

      const hashedPassword = await bcrypt.hash(user.password, 10);

      await this.prisma.user.create({
        data: {
          name: user.name,
          email: user.email,
          password: hashedPassword,
        },
      });

      return { message: 'Conta criada com sucesso!' };
    } catch (error) {
      if (error instanceof BadRequestException || 
          error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException('Erro ao criar conta');
    }
  }
}

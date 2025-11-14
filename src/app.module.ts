import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { CommitmentsService } from './modules/commitments/services/commitments.service';
import { CommitmentsController } from './modules/commitments/controllers/commitments.controller';
import { envSchema } from '../env';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { AuthService } from './modules/auth/services/auth.service';
import { UsersController } from './modules/users/controllers/users.controller';
import { UsersService } from './modules/users/services/users.service';
@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
    }),
    AuthModule,
  ],
  controllers: [CommitmentsController, UsersController],  
  providers: [PrismaService, CommitmentsService, AuthService, UsersService],
})
export class AppModule {}

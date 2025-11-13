import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { CommitmentsService } from './modules/commitments/services/commitments.service';
import { CommitmentsController } from './modules/commitments/controllers/commitments.controller';
import { envSchema } from '../env';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
    }),
  ],
  controllers: [CommitmentsController],
  providers: [PrismaService, CommitmentsService],
})
export class AppModule {}

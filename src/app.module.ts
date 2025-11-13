import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { CommitmentsService } from './modules/commitments/services/commitments.service';
import { CommitmentsController } from './modules/commitments/controllers/commitments.controller';

@Module({
  controllers: [CommitmentsController],
  providers: [PrismaService, CommitmentsService],
})
export class AppModule {}

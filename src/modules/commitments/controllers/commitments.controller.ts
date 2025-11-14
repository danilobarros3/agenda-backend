import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  ParseIntPipe,
  Query,
  HttpCode,
  UseGuards,
  Request,
} from '@nestjs/common';
import { CommitmentsService } from '../services/commitments.service';
import type { CreateCommitmentDto } from '../types/types';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt.guards';

@Controller('commitments')
export class CommitmentsController {
  constructor(private readonly commitmentsService: CommitmentsService) {}

  @Post('createCommitment')
  @UseGuards(JwtAuthGuard)
  create(
    @Request() req: any,
    @Body() createCommitmentDto: CreateCommitmentDto,
  ) {
    const userId = req.user.id;
    return this.commitmentsService.createCommitment(createCommitmentDto, userId);
  }

  @Get('getCommitments')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  getCommitments(
    @Request() req: any,
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('title') title?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const userId = req.user.id;
    const pageNumber = page ? parseInt(page, 10) : 1;
    const pageSizeNumber = pageSize ? parseInt(pageSize, 10) : 10;
    return this.commitmentsService.getAllCommitments(
      userId,
      pageNumber,
      pageSizeNumber,
      {
        title,
        startDate,
        endDate,
      },
    );
  }

  @Get('getCommitment/:id')
  @UseGuards(JwtAuthGuard)
  getCommitment(@Request() req: any, @Param('id', ParseIntPipe) id: number) {
    const userId = req.user.id;
    return this.commitmentsService.getCommitmentById(id, userId);
  }

  @Put('updateCommitment/:id')
  @UseGuards(JwtAuthGuard)
  update(
    @Request() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCommitmentDto: Partial<CreateCommitmentDto>,
  ) {
    const userId = req.user.id;
    return this.commitmentsService.updateCommitment(id, updateCommitmentDto, userId);
  }

  @Delete('deleteCommitment/:id')
  @UseGuards(JwtAuthGuard)
  deleteCommitment(@Request() req: any, @Param('id', ParseIntPipe) id: number) {
    const userId = req.user.id;
    return this.commitmentsService.deleteCommitment(id, userId);
  }
}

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
} from '@nestjs/common';
import { CommitmentsService } from '../services/commitments.service';
import type { CreateCommitmentDto } from '../types/types';

@Controller('commitments')
export class CommitmentsController {
  constructor(private readonly commitmentsService: CommitmentsService) {}

  @Post('createCommitment')
  create(@Body() createCommitmentDto: CreateCommitmentDto) {
    return this.commitmentsService.createCommitment(createCommitmentDto);
  }

  @Get('getCommitments')
  @HttpCode(200)
  getCommitments(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('title') title?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const pageNumber = page ? parseInt(page, 10) : 1;
    const pageSizeNumber = pageSize ? parseInt(pageSize, 10) : 10;
    return this.commitmentsService.getAllCommitments(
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
  getCommitment(@Param('id', ParseIntPipe) id: number) {
    return this.commitmentsService.getCommitmentById(id);
  }

  @Put('updateCommitment/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCommitmentDto: Partial<CreateCommitmentDto>,
  ) {
    return this.commitmentsService.updateCommitment(id, updateCommitmentDto);
  }

  @Delete('deleteCommitment/:id')
  deleteCommitment(@Param('id', ParseIntPipe) id: number) {
    return this.commitmentsService.deleteCommitment(id);
  }
}

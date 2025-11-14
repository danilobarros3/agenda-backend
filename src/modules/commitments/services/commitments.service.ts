import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateCommitmentDto } from '../types/types';

@Injectable()
export class CommitmentsService {
  constructor(private prisma: PrismaService) {}

  async createCommitment(createCommitmentDto: CreateCommitmentDto, userId: number) {
    try {
      await this.prisma.commitment.create({
        data: {
          title: createCommitmentDto.title,
          description: createCommitmentDto.description,
          dateTime: createCommitmentDto.dateTime
            ? new Date(createCommitmentDto.dateTime)
            : new Date(),
          userId: userId,
        },
      });
      return { message: 'Compromisso criado com sucesso!' };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Erro ao criar compromisso: ${error.message}`);
      }
      throw new Error('Erro desconhecido ao criar compromisso');
    }
  }

  async getAllCommitments(
    userId: number,
    page: number = 1,
    pageSize: number = 10,
    filters?: {
      title?: string;
      startDate?: string;
      endDate?: string;
    },
  ) {
    try {
      const skip = (page - 1) * Number(pageSize);
      const where: any = {
        userId: userId,
        ...(filters?.title && { title: { contains: filters.title } }),
      };

      if (filters?.startDate || filters?.endDate) {
        where.dateTime = {};
        if (filters.startDate) {
          const startDate = new Date(filters.startDate);
          startDate.setHours(0, 0, 0, 0);
          where.dateTime.gte = startDate;
        }
        if (filters.endDate) {
          const endDate = new Date(filters.endDate);
          endDate.setHours(23, 59, 59, 999);
          where.dateTime.lte = endDate;
        }
      }

      const total = await this.prisma.commitment.count({ where });
      const totalPages = Math.ceil(total / Number(pageSize));

      const commitments = await this.prisma.commitment.findMany({
        skip,
        take: Number(pageSize),
        orderBy: {
          id: 'desc',
        },
        where,
      });

      return { commitments, total, totalPages, currentPage: page };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Erro ao buscar compromissos: ${error.message}`);
      }
      throw new Error('Erro desconhecido ao buscar compromissos');
    }
  }

  async getCommitmentById(id: number, userId: number) {
    try {
      const commitment = await this.prisma.commitment.findUnique({
        where: { id },
      });
      if (!commitment) {
        throw new NotFoundException('Compromisso não encontrado');
      }
      if (commitment.userId !== userId) {
        throw new ForbiddenException('Você não tem permissão para acessar este compromisso');
      }
      return commitment;
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error instanceof Error) {
        throw new Error(`Erro ao buscar compromisso: ${error.message}`);
      }
      throw new Error('Erro desconhecido ao buscar compromisso');
    }
  }

  async updateCommitment(
    id: number,
    updateCommitmentDto: Partial<CreateCommitmentDto>,
    userId: number,
  ) {
    try {
      const existingCommitment = await this.prisma.commitment.findUnique({
        where: { id },
      });

      if (!existingCommitment) {
        throw new NotFoundException('Compromisso não encontrado');
      }

      if (existingCommitment.userId !== userId) {
        throw new ForbiddenException('Você não tem permissão para atualizar este compromisso');
      }

      await this.prisma.commitment.update({
        where: { id },
        data: {
          ...(updateCommitmentDto.title && {
            title: updateCommitmentDto.title,
          }),
          ...(updateCommitmentDto.description !== undefined && {
            description: updateCommitmentDto.description,
          }),
          ...(updateCommitmentDto.dateTime && {
            dateTime: new Date(updateCommitmentDto.dateTime),
          }),
        },
      });
      return { message: 'Compromisso atualizado com sucesso!' };
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Erro ao atualizar compromisso');
    }
  }

  async deleteCommitment(id: number, userId: number) {
    try {
      const existingCommitment = await this.prisma.commitment.findUnique({
        where: { id },
      });

      if (!existingCommitment) {
        throw new NotFoundException('Compromisso não encontrado');
      }

      if (existingCommitment.userId !== userId) {
        throw new ForbiddenException('Você não tem permissão para deletar este compromisso');
      }

      await this.prisma.commitment.delete({
        where: { id },
      });
      return { message: 'Compromisso deletado com sucesso!' };
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof ForbiddenException) {
        throw error;
      }
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Erro ao deletar compromisso');
    }
  }
}

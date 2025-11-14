import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import type { ICreateUserDto } from '../services/users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('createUser')
  async createUser(@Body() createUser: ICreateUserDto): Promise<{ message: string }> {
    return await this.usersService.createUser(createUser);
  }
}

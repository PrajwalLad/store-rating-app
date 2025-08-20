import { Controller, Post, Get, Body, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateUserDto } from '../auth/dto/create-user.dto';
import { RolesGuard } from '../guards/role.guard';
import { Roles } from '../decorators/role.decorator';
import { UserRole } from '../user/user.entity';

@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(UserRole.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('users')
  async createUser(@Body() body: CreateUserDto) {
    return this.adminService.createUser(body);
  }

  @Post('stores')
  async createStore(@Body() body: { name: string; address: string; ownerId: number }) {
    return this.adminService.createStore(body);
  }

  @Get('dashboard')
  async getDashboard() {
    return this.adminService.getDashboard();
  }

  @Get('users')
  async getUsers(
    @Query('name') name?: string,
    @Query('email') email?: string,
    @Query('address') address?: string,
    @Query('role') role?: string,
  ) {
    return this.adminService.getUsers({ name, email, address, role });
  }
}
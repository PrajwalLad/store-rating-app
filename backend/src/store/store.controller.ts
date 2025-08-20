import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { StoreService } from './store.service';
import { RolesGuard } from '../guards/role.guard';
import { Roles } from '../decorators/role.decorator';
import { UserRole } from '../user/user.entity';
import { AuthGuard } from '@nestjs/passport';

@Controller('owner')
export class StoreController {
  constructor(private readonly storeService: StoreService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.OWNER)
  @Get('dashboard')
  async getOwnerDashboard(@Req() req: any) {
    return this.storeService.getOwnerDashboard(req.user.id);
  }
}

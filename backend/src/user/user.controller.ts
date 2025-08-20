import {
  Controller,
  Get,
  Query,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('stores')
  async getStores(
    @Query('name') name?: string,
    @Query('address') address?: string,
  ) {
    return this.userService.getStores({ name, address });
  }

  @Get('stores/:id')
  async getStoreById(
    @Param('id') id: number
  ) {
    return this.userService.getStoreById(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('ratings/:storeId')
  async submitRating(
    @Param('storeId') storeId: number,
    @Body() body: { rating: number; ratingMessage?: string },
    @Req() req: any,
  ) {
    return this.userService.submitRating(
      req.user.id,
      storeId,
      body.rating,
      body.ratingMessage,
    );
  }

  @Get('ratings/:storeId')
  @UseGuards(AuthGuard('jwt'))
  async getUserRating(
    @Param('storeId') storeId: number,
    @Req() req
  ) {
    const userId = req.user.id;
    return this.userService.getUserRating(userId, storeId);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('ratings/:storeId')
  async updateRating(
    @Param('storeId') storeId: number,
    @Body() body: {rating: number, newMessage?: string},
    @Req() req: any,
  ) {
    return this.userService.updateRating(req.user.id, storeId, body.rating, body.newMessage);
  }
}
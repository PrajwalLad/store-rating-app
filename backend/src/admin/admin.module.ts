import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { User } from '../user/user.entity';
import { Store } from '../store/store.entity';
import { Ratings } from '../rating/rating.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Store, Ratings])
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}

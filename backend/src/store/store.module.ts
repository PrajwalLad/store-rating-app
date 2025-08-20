import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "../user/user.entity";
import { Store } from "./store.entity";
import { Ratings } from "../rating/rating.entity";
import { StoreController } from "./store.controller";
import { StoreService } from "./store.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Store, Ratings])
  ],
  controllers: [StoreController],
  providers: [StoreService],
})
export class StoreModule {}
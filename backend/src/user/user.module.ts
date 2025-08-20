import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { Store } from "../store/store.entity";
import { Ratings } from "../rating/rating.entity";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Store, Ratings])
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
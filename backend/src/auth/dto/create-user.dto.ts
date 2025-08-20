import { IsEmail, IsEnum, IsNotEmpty, IsOptional, Length, Matches } from "class-validator";
import { UserRole } from "../../user/user.entity";

export class CreateUserDto {
  @IsNotEmpty()
  @Length(20, 60)
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  @Length(8, 16)
  @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*])/, {
    message: "Password must contain at least one uppercase letter and one special character"
  })
  password: string;

  @Length(0, 400)
  address: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole
}

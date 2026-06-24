import { IsEmail, IsString, MinLength, MaxLength, IsNotEmpty } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(50)
  @IsNotEmpty()
  password: string;

  @IsString()
  @MinLength(3)
  @MaxLength(100)
  @IsNotEmpty()
  fullName: string;

  @IsString()
  @MinLength(3)
  @MaxLength(255)
  @IsNotEmpty()
  businessName: string;
}

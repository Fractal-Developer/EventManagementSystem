import { IsEmail, IsNotEmpty, IsString, Length } from "@nestjs/class-validator";

export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    @Length(2, 30)
    name: string;
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @Length(5, 30)
    email: string;
    @IsString()
    @IsNotEmpty()
    @Length(2, 16)
    password: string;
}
import * as yup from 'yup';

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()                    // ← @Transform trim()
    .email('Invalid email format')  // ← @IsEmail()
    .min(5, 'Email must be at least 5 characters') // ← @Length(5, 30)
    .max(30, 'Email is too long')
    .required('Email is required'),   // ← @IsNotEmpty()

  password: yup
    .string()
    .min(2, 'Password must be at least 2 characters') // ← @Length(2, 16)
    .max(16, 'Password is too long')
    .required('Password is required')     // ← @IsNotEmpty()
});

export type LoginDto = yup.InferType<typeof loginSchema>;



/* import { IsEmail, IsNotEmpty, IsString, Length, MaxLength, MinLength } from "@nestjs/class-validator";
import { Transform, TransformFnParams } from "class-transformer";

export class LoginDto {
    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @Length(5, 30)
    @Transform(({ value }: TransformFnParams) => value?.trim().toLowerCase())
    email: string;
    @IsString()
    @IsNotEmpty()
    @Length(2, 16)
    password: string;
} */
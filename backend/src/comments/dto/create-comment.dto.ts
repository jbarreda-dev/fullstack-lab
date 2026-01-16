import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateCommentDto {
  @IsString() 
  @IsNotEmpty()
  postId: string;

  @IsString() 
  @IsNotEmpty() 
  @MinLength(2)
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString() 
  @IsNotEmpty() 
  @MinLength(2)
  body: string;
}
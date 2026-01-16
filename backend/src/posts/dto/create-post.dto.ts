import { IsNotEmpty, IsString, MinLength } from 'class-validator';
export class CreatePostDto {
  @IsString() 
  @IsNotEmpty() 
  @MinLength(3)
  title: string;

  @IsString() 
  @IsNotEmpty() 
  @MinLength(5)
  body: string;

  @IsString() 
  @IsNotEmpty() 
  @MinLength(2)
  author: string;
}
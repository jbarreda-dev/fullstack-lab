import { Controller, Get, Post as HttpPost, Body, Param, Put, Delete } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { plainToInstance } from 'class-transformer';
import { validateOrReject } from 'class-validator';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @HttpPost()
  create(@Body() dto: CreatePostDto) {
    return this.postsService.create(dto);
  }

  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePostDto) {
    return this.postsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(id);
  }

  @HttpPost('bulk')
  async bulk(@Body() posts: CreatePostDto[]) {
    // Validar cada elemento del array con DTO
    const instances = plainToInstance(CreatePostDto, posts);
    for (const p of instances) {
      await validateOrReject(p, { whitelist: true, forbidNonWhitelisted: true });
    }

    const result = await this.postsService.bulkCreate(instances);
    return { message: 'Posts insertados satisfactoriamente', count: result.length };
  }
}

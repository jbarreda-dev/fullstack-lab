import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post } from './schemas/post.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post.name) private postModel: Model<Post>,
  ) {}

  create(dto: CreatePostDto) {
    return this.postModel.create(dto);
  }

  findAll() {
    return this.postModel.find().exec();
  }

  findOne(id: string) {
    return this.postModel.findById(id).exec();
  }

  update(id: string, dto: UpdatePostDto) {
    return this.postModel.findByIdAndUpdate(id, dto, { new: true }).exec();
  }

  remove(id: string) {
    return this.postModel.findByIdAndDelete(id).exec();
  }

  bulkCreate(posts: CreatePostDto[]) {
    return this.postModel.insertMany(posts);
  }
}

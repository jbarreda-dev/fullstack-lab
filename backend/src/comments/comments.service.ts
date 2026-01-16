import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Comment } from './schemas/comment.schema';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentsService {
  constructor(@InjectModel(Comment.name) private commentModel: Model<Comment>) {}

  create(dto: CreateCommentDto) {
    return this.commentModel.create({
      postId: new Types.ObjectId(dto.postId),
      name: dto.name,
      email: dto.email,
      body: dto.body,
    });
  }

  findAll() {
    return this.commentModel.find().exec();
  }

  findOne(id: string) {
    return this.commentModel.findById(id).exec();
  }

  update(id: string, dto: UpdateCommentDto) {
    return this.commentModel.findByIdAndUpdate(id, dto, { new: true }).exec();
  }

  remove(id: string) {
    return this.commentModel.findByIdAndDelete(id).exec();
  }

  findByPost(postId: string) {
    return this.commentModel.find({ postId: new Types.ObjectId(postId) }).exec();
  }
}

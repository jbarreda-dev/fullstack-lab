import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PostsModule } from './posts/posts.module';
import { CommentsModule } from './comments/comments.module';


@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI as string),
    PostsModule,
    CommentsModule,
  ],
})


export class AppModule {}

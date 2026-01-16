import { Routes } from '@angular/router';
import { PostsListComponent } from './features/posts/posts-list/posts-list.component';
import { PostCreateComponent } from './features/posts/post-create/post-create.component';
import { PostDetailComponent } from './features/posts/post-detail/post-detail.component';

export const routes: Routes = [
  { path: '', component: PostsListComponent },
  { path: 'posts/new', component: PostCreateComponent },
  { path: 'posts/:id', component: PostDetailComponent },
];


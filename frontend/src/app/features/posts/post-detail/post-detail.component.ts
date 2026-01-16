import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Post } from '../../../core/models/post.model';
import { Comment } from '../../../core/models/comment.model';
import { ConfirmDeleteComponent } from '../../../shared/components/confirm-delete/confirm-delete.component';
import { DateDmyPipe } from '../../../shared/pipes/date-dmy.pipe';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ConfirmDeleteComponent, DateDmyPipe ],
  templateUrl: './post-detail.component.html',
  
})
export class PostDetailComponent implements OnInit {
  postId = '';
  post: Post | null = null;
  comments: Comment[] = [];

  loadingPost = false;
  loadingComments = false;
  error: any = null;

  // Form comment
  name = '';
  email = '';
  body = '';
  savingComment = false;

  //variables edición
  editing = false;
  editTitle = '';
  editBody = '';
  editAuthor = '';
  savingPost = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = { message: 'No se encontró el id del post en la ruta.' };
      return;
    }
    this.postId = id;
    this.loadPost();
    this.loadComments();
  }

  loadPost(): void {
    this.loadingPost = true;
    this.error = null;

    this.api.getPost(this.postId).subscribe({
      next: (data) => {
        this.post = data;
        this.loadingPost = false;
      },
      error: (err) => {
        this.error = err;
        this.loadingPost = false;
      },
    });
  }

  loadComments(): void {
    this.loadingComments = true;

    this.api.getCommentsByPost(this.postId).subscribe({
      next: (data) => {
        this.comments = data;
        this.loadingComments = false;
      },
      error: (err) => {
        this.error = err;
        this.loadingComments = false;
      },
    });
  }

  deletePost(): void {
    this.api.deletePost(this.postId).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => (this.error = err),
    });
  }

  submitComment(): void {
    this.error = null;
    this.savingComment = true;

    this.api
      .createComment({
        postId: this.postId,
        name: this.name,
        email: this.email,
        body: this.body,
      })
      .subscribe({
        next: () => {
          this.savingComment = false;
          // limpiar form
          this.name = '';
          this.email = '';
          this.body = '';
          // recargar comments
          this.loadComments();
        },
        error: (err) => {
          this.error = err;
          this.savingComment = false;
        },
      });
  }

  //eliminar
  deleteComment(commentId: string): void {
    this.api.deleteComment(commentId).subscribe({
      next: () => this.loadComments(),
      error: (err) => (this.error = err),
    });
  }

  //editar
  startEdit(): void {
  if (!this.post) return;
  this.editing = true;
  this.editTitle = this.post.title;
  this.editBody = this.post.body;
  this.editAuthor = this.post.author;
  }

  cancelEdit(): void {
    this.editing = false;
  }

  saveEdit(): void {
    if (!this.post) return;

    this.savingPost = true;
    this.error = null;

    this.api.updatePost(this.postId, {
      title: this.editTitle,
      body: this.editBody,
      author: this.editAuthor,
    }).subscribe({
      next: (updated) => {
        this.post = updated;
        this.editing = false;
        this.savingPost = false;
      },
      error: (err) => {
        this.error = err;
        this.savingPost = false;
      },
    });
  }

}


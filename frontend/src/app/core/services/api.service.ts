import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, catchError, delay } from 'rxjs/operators';
import { Post } from '../models/post.model';
import { Comment } from '../models/comment.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // POSTS
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/posts`).pipe(
      delay(300), // simulación de latencia
      tap(() => console.log('[Api] Posts cargados')),
      catchError(err => {
        console.error('[Api] Error cargando posts', err);
        return throwError(() => err);
      })
    );
  }

  getPost(id: string): Observable<Post> {
    return this.http.get<Post>(`${this.baseUrl}/posts/${id}`);
  }

  createPost(payload: { title: string; body: string; author: string }): Observable<Post> {
    return this.http.post<Post>(`${this.baseUrl}/posts`, payload);
  }

  updatePost(id: string, payload: { title?: string; body?: string; author?: string }): Observable<Post> {
    return this.http.put<Post>(`${this.baseUrl}/posts/${id}`, payload);
  }

  deletePost(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/posts/${id}`);
  }

  bulkPosts(payload: { title: string; body: string; author: string }[]): Observable<{ message: string; count: number }> {
    return this.http.post<{ message: string; count: number }>(`${this.baseUrl}/posts/bulk`, payload);
  }

  // COMMENTS
  getCommentsByPost(postId: string): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.baseUrl}/comments`, { params: { postId } });
  }

  createComment(payload: { postId: string; name: string; email: string; body: string }): Observable<Comment> {
    return this.http.post<Comment>(`${this.baseUrl}/comments`, payload);
  }

  deleteComment(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/comments/${id}`);
  }
}

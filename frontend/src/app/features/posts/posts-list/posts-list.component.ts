import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { Post } from '../../../core/models/post.model';
import { Subject } from 'rxjs';
import { switchMap, tap } from 'rxjs/operators'

@Component({
  selector: 'app-posts-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './posts-list.component.html',
})
export class PostsListComponent implements OnInit {
  reload$ = new Subject<void>();
  posts = signal<Post[]>([]);
  search = signal('');
  loading = signal(false);
  error = signal<any>(null);

  filteredPosts = computed(() =>
    this.posts().filter((p) =>
      p.title.toLowerCase().includes(this.search().toLowerCase())
    )
  );

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.reload$
    .pipe(
      tap(() => this.loading.set(true)),
      switchMap(() => this.api.getPosts())
    )
    .subscribe({
      next: data => {
        this.posts.set(data);
        this.loading.set(false);
      },
      error: err => {
        this.error.set(err);
        this.loading.set(false);
      }
    });

  this.reload$.next();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);

    this.api.getPosts().subscribe({
      next: (data) => {
        this.posts.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err);
        this.loading.set(false);
      },
    });
  }

  onSearch(value: string) {
    this.search.set(value);
  }

  deletePost(id: string): void {
    if (!confirm('¿Eliminar este post?')) return;

    this.api.deletePost(id).subscribe({
    next: () => this.reload$.next(),
    error: err => this.error.set(err),
  });
  }
}
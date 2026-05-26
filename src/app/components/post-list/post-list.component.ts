import { Component, OnInit } from '@angular/core';
import { ApiService, Post } from '../../services/api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.css'],
})
export class PostListComponent implements OnInit {
  posts$!: Observable<Post[]>; // Observable untuk async pipe
  posts: Post[] = [];
  selectedPost: Post | null = null;
  isLoading = false;
  error: string | null = null;
  // Form data
  newPost = {
    title: '',
    body: '',
    userId: 1,
  };
  constructor(private apiService: ApiService) {}
  ngOnInit(): void {
    this.loadPosts();
  }
  loadPosts(): void {
    this.isLoading = true;
    this.error = null;

    this.apiService.getPosts().subscribe({
     next: (data: Post[]) => {
        this.posts = data.slice(0, 10); // Ambil 10 posts pertama
        this.isLoading = false;
      },
      error: (err: any) => {
        this.error = err.message;
        this.isLoading = false;
      },
    });
  }
  viewPost(id: number): void {
    this.apiService.getPostById(id).subscribe({
      next: (post: Post) => {
        this.selectedPost = post;
      },
      error: (err: any) => {
        alert('Error: ' + err.message);
      },
    });
  }
  createPost(): void {
    if (!this.newPost.title || !this.newPost.body) {
      alert('Title and body are required');
      return;
    }
    this.apiService.createPost(this.newPost).subscribe({
      next: (post: Post) => {
        alert('Post created successfully!');
        console.log('New post:', post);
        // Reset form
        this.newPost = { title: '', body: '', userId: 1 };
      },
      error: (err: any) => {
        alert('Error creating post: ' + err.message);
      },
    });
  }
  deletePost(id: number): void {
    if (!confirm('Delete this post?')) return;
    this.apiService.deletePost(id).subscribe({
      next: () => {
        this.posts = this.posts.filter((p) => p.id !== id);
        alert('Post deleted!');
      },
      error: (err: any) => {
        alert('Error deleting post: ' + err.message);
      },
    });
  }
  closeDetail(): void {
    this.selectedPost = null;
  }
}

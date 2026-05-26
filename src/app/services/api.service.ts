import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry, map } from 'rxjs/operators';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private apiUrl = 'https://jsonplaceholder.typicode.com';
  constructor(private http: HttpClient) {}
  // GET: Ambil semua posts
  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.apiUrl}/posts`).pipe(
      retry(2), // Retry 2x jika gagal
      catchError(this.handleError),
    );
  }
  // GET: Ambil post berdasarkan ID
  getPostById(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/posts/${id}`).pipe(catchError(this.handleError));
  }
  // POST: Tambah post baru
  createPost(post: Partial<Post>): Observable<Post> {
    return this.http.post<Post>(`${this.apiUrl}/posts`, post).pipe(catchError(this.handleError));
  } // PUT: Update post
  updatePost(id: number, post: Partial<Post>): Observable<Post> {
    return this.http
      .put<Post>(`${this.apiUrl}/posts/${id}`, post)
      .pipe(catchError(this.handleError));
  }
  // DELETE: Hapus post
  deletePost(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/posts/${id}`).pipe(catchError(this.handleError));
  }
  // GET dengan query parameters
  getPostsByUserId(userId: number): Observable<Post[]> {
    return this.http
      .get<Post[]>(`${this.apiUrl}/posts?userId=${userId}`)
      .pipe(catchError(this.handleError));
  }
  // Error handling
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Server Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

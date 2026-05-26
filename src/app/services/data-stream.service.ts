import { Injectable } from '@angular/core';
import { Observable, interval, of, from, BehaviorSubject } from 'rxjs';
import { map, filter, tap, take } from 'rxjs/operators';
@Injectable({
  providedIn: 'root',
})
export class DataStreamService {
  // BehaviorSubject - menyimpan nilai terakhir
  private messageSubject = new BehaviorSubject<string>('Initial message');
  public message$ = this.messageSubject.asObservable();
  constructor() {}
  // Observable sederhana dengan of()
  getSimpleObservable(): Observable<number> {
    return of(1, 2, 3, 4, 5);
  }
  // Observable dari array menggunakan from()
  getArrayObservable(): Observable<string> {
    const fruits = ['Apple', 'Banana', 'Orange', 'Mango', 'Grape'];
    return from(fruits);
  }
  // Observable dengan interval (emit setiap detik)
  getIntervalObservable(): Observable<number> {
    return interval(1000).pipe(
      take(10), // Hanya emit 10 kali
      map((value) => value + 1), // Transform: 0,1,2 → 1,2,3
      tap((value) => console.log('Interval emitted:', value)),
    );
  }
  // Observable dengan transformasi
  getNumbersWithOperation(): Observable<string> {
    return of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).pipe(
      filter((num) => num % 2 === 0), // Filter: hanya angka genap
      map((num) => num * 2), // Transform: kalikan 2
      map((num) => `Hasil: ${num}`), // Transform ke string
      tap((result) => console.log('Processing:', result)),
    );
  }
  // Custom Observable
  getCustomObservable(): Observable<string> {
    return new Observable((observer) => {
      observer.next('First emission');

      setTimeout(() => {
        observer.next('Second emission after 1s');
      }, 1000);
      setTimeout(() => {
        observer.next('Third emission after 2s');
      }, 2000);
      setTimeout(() => {
        observer.next('Fourth emission after 3s');
        observer.complete(); // Selesai
      }, 3000);
      // Cleanup function
      return () => {
        console.log('Observable unsubscribed');
      };
    });
  }
  // Update message (untuk BehaviorSubject)
  updateMessage(newMessage: string): void {
    this.messageSubject.next(newMessage);
  }
  // Simulasi API call dengan delay
  getUsers(): Observable<any[]> {
    const users = [
      { id: 1, name: 'Budi', email: 'budi@email.com' },
      { id: 2, name: 'Ani', email: 'ani@email.com' },
      { id: 3, name: 'Citra', email: 'citra@email.com' },
    ];
    return new Observable((observer) => {
      setTimeout(() => {
        observer.next(users);
        observer.complete();
      }, 1500); // Delay 1.5 detik
    });
  }
}

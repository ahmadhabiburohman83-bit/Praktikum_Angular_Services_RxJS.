import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataStreamService } from '../../services/data-stream.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-observable-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './observable-demo.component.html',
  styleUrls: ['./observable-demo.component.css'],
})
export class ObservableDemoComponent implements OnInit, OnDestroy {
  simpleResults: number[] = [];
  arrayResults: string[] = [];
  intervalValue: number = 0;
  operationResults: string[] = [];
  customResults: string[] = [];
  users: any[] = [];
  currentMessage: string = '';
  isLoading: boolean = false;
  // Subscriptions untuk cleanup
  private subscriptions = new Subscription();
  constructor(private dataStreamService: DataStreamService) {}
  ngOnInit(): void {
    // Subscribe to message BehaviorSubject
    this.subscriptions.add(
    this.dataStreamService.message$.subscribe((msg: string) => {
        this.currentMessage = msg;
      }),
    );
  }
  ngOnDestroy(): void {
    // Unsubscribe semua subscriptions
    this.subscriptions.unsubscribe();
  }
  testSimpleObservable(): void {
    this.simpleResults = [];
    this.subscriptions.add(
      this.dataStreamService.getSimpleObservable().subscribe({
        next: (value) => {
          this.simpleResults.push(value);
        },
        complete: () => {
          console.log('Simple Observable completed');
        },
      }),
    );
  }
  testArrayObservable(): void {
    this.arrayResults = [];
    this.subscriptions.add(
      this.dataStreamService.getArrayObservable().subscribe({
        next: (value) => {
          this.arrayResults.push(value);
        },
        complete: () => {
          console.log('Array Observable completed');
        },
      }),
    );
  }
  testIntervalObservable(): void {
    this.intervalValue = 0;
    this.subscriptions.add(
      this.dataStreamService.getIntervalObservable().subscribe({
        next: (value) => {
          this.intervalValue = value;
        },
        complete: () => {
          console.log('Interval Observable completed');
        },
      }),
    );
  }
  testOperationObservable(): void {
    this.operationResults = [];
    this.subscriptions.add(
      this.dataStreamService.getNumbersWithOperation().subscribe({
        next: (value) => {
          this.operationResults.push(value);
        },
        complete: () => {
          console.log('Operation Observable completed');
        },
      }),
    );
  }
  testCustomObservable(): void {
    this.customResults = [];
    this.subscriptions.add(
      this.dataStreamService.getCustomObservable().subscribe({
        next: (value) => {
          this.customResults.push(value);
        },
        error: (err) => {
          console.error('Error:', err);
        },
        complete: () => {
          console.log('Custom Observable completed');
        },
      }),
    );
  }
  loadUsers(): void {
    this.isLoading = true;
    this.users = [];
    this.subscriptions.add(
      this.dataStreamService.getUsers().subscribe({
        next: (data) => {
          this.users = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading users:', err);
          this.isLoading = false;
        },
      }),
    );
  }
  sendMessage(): void {
    const newMessage = 'Message sent at ' + new Date().toLocaleTimeString();
    this.dataStreamService.updateMessage(newMessage);
  }
}

import { Injectable, inject, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, delay, tap } from 'rxjs';

// Define an interface for better type safety
export interface CalendarEvent {
  title: string;
  category: string;
  startDate: Date;
  endDate: Date;
}

@Injectable({ providedIn: 'root' })
export class EventService {
  private snackBar = inject(MatSnackBar);

  // 1. Create a Signal to store the list of events
  // This acts as your "Local Database"
  private eventsSignal = signal<CalendarEvent[]>([]);

  // 2. Expose the signal as a read-only value for components to consume
  events = this.eventsSignal.asReadonly();

  saveEvent(data: CalendarEvent) {
    const isSuccess = Math.random() > 0.2;

    return of(data).pipe(
      delay(1000),
      tap(() => {
        if (!isSuccess) {
          throw new Error('Database connection failed. Please try again.');
        }

        // 3. On success, add the new event to our local signal list
        this.addEventToLocalStore(data);
        this.showSuccessMessage('Event created successfully!');
      })
    );
  }

  private addEventToLocalStore(newEvent: CalendarEvent) {
    // This updates the signal, which instantly updates any UI looking at 'events'
    this.eventsSignal.update(currentEvents => [...currentEvents, newEvent]);
  }

  showErrorMessage(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      verticalPosition: 'top',
      panelClass: ['error-snackbar'] // Ensure this class is in your styles.css
    });
  }

  // Added a success snackbar for better UX
  private showSuccessMessage(message: string) {
    this.snackBar.open(message, 'Great!', {
      duration: 3000,
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });
  }
}

import { Injectable, inject, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of, delay, tap } from 'rxjs';

export interface CalendarEvent {
  title: string;
  category: string;
  startDate: Date;
  endDate: Date;
  imageUrl?: string;
}

@Injectable({ providedIn: 'root' })
export class EventService {
  private snackBar = inject(MatSnackBar);

  // Initializing with 3 mock events to match your design reference
  private eventsSignal = signal<CalendarEvent[]>([
    {
      title: 'Name of the Event',
      category: 'Social',
      startDate: new Date(),
      endDate: new Date(),
      imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1000'
    },
    {
      title: 'Name of the Event',
      category: 'Workshop',
      startDate: new Date(),
      endDate: new Date(),
      imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1000'
    },
    {
      title: 'Name of the Event',
      category: 'Concert',
      startDate: new Date(),
      endDate: new Date(),
      imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000'
    }
  ]);

  events = this.eventsSignal.asReadonly();

  saveEvent(data: CalendarEvent) {
    const isSuccess = Math.random() > 0.2;

    return of(data).pipe(
      delay(1000),
      tap(() => {
        if (!isSuccess) {
          throw new Error('Database connection failed. Please try again.');
        }

        this.addEventToLocalStore(data);
        this.showSuccessMessage('Event created successfully!');
      })
    );
  }

  private addEventToLocalStore(newEvent: CalendarEvent) {
    // If the user didn't provide an image in the form,
    // we give them a decent default to keep the UI clean
    const eventWithImage = {
      ...newEvent,
      imageUrl: newEvent.imageUrl || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=1000'
    };

    this.eventsSignal.update(currentEvents => [...currentEvents, eventWithImage]);
  }

  showErrorMessage(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      verticalPosition: 'top',
      panelClass: ['error-snackbar']
    });
  }

  private showSuccessMessage(message: string) {
    this.snackBar.open(message, 'Great!', {
      duration: 3000,
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });
  }
}

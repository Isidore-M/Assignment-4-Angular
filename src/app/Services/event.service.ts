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
      title: 'Midnight Jazz & Cocktails',
      category: 'Social',
      startDate: new Date(),
      endDate: new Date(),
      imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=1200',
    },
    {
      title: 'Product Design Worksho',
      category: 'Workshop',
      startDate: new Date(),
      endDate: new Date(),
      imageUrl: 'https://images.unsplash.com/photo-1558403194-611308249627?auto=format&fit=crop&q=80&w=1200',
    },
    {
      title: 'Summer Rooftop Gala',
      category: 'Concert',
      startDate: new Date(),
      endDate: new Date(),
      imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200',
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

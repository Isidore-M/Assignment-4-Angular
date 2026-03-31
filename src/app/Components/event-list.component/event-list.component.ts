import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog'; // Required for Popups
import { EventService } from '../../Services/event.service';
import { RsvpDialogComponent } from '../rsvp-dialog.component/rsvp-dialog.component';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatChipsModule,
    MatButtonModule,
    MatDialogModule, // Add this to imports
    DatePipe
  ],
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.css'
})
export class EventListComponent {
  private eventService = inject(EventService);
  private dialog = inject(MatDialog); // Inject the Dialog service

  // Reactive signal from the service
  events = this.eventService.events;

  /**
   * Opens the RSVP Popup
   * @param event The full event object from the clicked card
   */
  openRsvp(event: any) {
    const dialogRef = this.dialog.open(RsvpDialogComponent, {
      width: '450px',
      // This "data" object is how we pass info into the popup
      data: {
        eventTitle: event.title,
        eventDate: event.startDate
      },
      panelClass: 'custom-dialog-container' // For custom purple styling
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Result contains the Name, Email, and Attending status from the popup form
        console.log('User RSVP-ed:', result);
        // You can call a service here to save the RSVP if needed
      }
    });
  }

  deleteEvent(title: string) {
    console.log('Delete requested for:', title);
  }
}

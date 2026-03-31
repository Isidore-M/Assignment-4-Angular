import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common'; // Added DatePipe for clean dates
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button'; // Added for card actions
import { EventService } from '../../Services/event.service';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatChipsModule,
    MatButtonModule, // Required for [mat-button] or [mat-stroked-button]
    DatePipe         // Allows us to use | date in the template
  ],
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.css' // Changed to styleUrl (singular) for consistency
})
export class EventListComponent {
  private eventService = inject(EventService);

  // This signal is reactive; when the service updates the list,
  // this component will re-render automatically.
  events = this.eventService.events;

  // Optional: Method to handle event deletion if you want to extend functionality later
  deleteEvent(title: string) {
    // You could add a delete method to your EventService
    console.log('Delete requested for:', title);
  }
}

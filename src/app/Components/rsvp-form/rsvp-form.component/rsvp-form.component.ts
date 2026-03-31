import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { EventService } from '../../../Services/event.service';

@Component({
  selector: 'app-rsvp-form',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './rsvp-form.component.html',
  styleUrl: './rsvp-form.component.css'
})
export class RsvpFormComponent {
  // Inject the service to handle the "API" call and errors
  constructor(private eventService: EventService) {}

  onRsvp(form: NgForm) {
    if (form.valid) {
      console.log('RSVP Data:', form.value);

      this.eventService.saveEvent(form.value).subscribe({
        next: (response) => {
          console.log('RSVP Successful', response);
          form.resetForm(); // Clear the form on success
        },
        error: (err) => {
          // This triggers the MatSnackBar logic we wrote in the service
          this.eventService.showErrorMessage(err.message);
        }
      });
    }
  }
}

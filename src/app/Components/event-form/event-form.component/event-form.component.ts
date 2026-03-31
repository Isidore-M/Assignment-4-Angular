import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { EventService } from '../../../Services/event.service';
import { CustomValidators } from '../../../validators/custom-validators';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './event-form.component.html',
  styleUrl: './event-form.component.css'
})
export class EventFormComponent {
  // Using the modern 'inject' function (Angular 16+)
  private fb = inject(FormBuilder);
  private eventService = inject(EventService);

  eventForm: FormGroup;
  categories = ['Workshop', 'Conference', 'Webinar', 'Meetup'];

  constructor() {
    this.eventForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      category: ['', Validators.required],
      startDate: [null, Validators.required],
      endDate: [null, Validators.required]
    }, {
      // This is the custom cross-field validator for the date range
      validators: CustomValidators.dateRangeValidator
    });
  }

  onSubmit() {
    if (this.eventForm.valid) {
      console.log('Submitting Event:', this.eventForm.value);

      this.eventService.saveEvent(this.eventForm.value).subscribe({
        next: (response) => {
          console.log('Success!', response);
          this.eventForm.reset();
          // Resetting validation states so the red errors don't appear after a reset
          Object.keys(this.eventForm.controls).forEach(key => {
            this.eventForm.get(key)?.setErrors(null);
          });
        },
        error: (err) => {
          // This triggers the MatSnackBar logic from our service
          this.eventService.showErrorMessage(err.message);
        }
      });
    }
  }
}

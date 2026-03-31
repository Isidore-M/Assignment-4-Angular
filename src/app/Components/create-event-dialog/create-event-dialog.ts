import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { EventService } from '../../Services/event.service';
import { CustomValidators } from '../../validators/custom-validators';

@Component({
  selector: 'app-create-event-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule, MatDialogModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatDatepickerModule, MatSelectModule
  ],
  templateUrl: './create-event-dialog.html',
  styles: [`
    .dialog-container { padding: 10px; min-width: 400px; }
    mat-form-field { width: 100%; margin-bottom: 5px; }
    h2 { color: #552B9A; margin-bottom: 20px; }
    .actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }
  `]
})
export class CreateEventDialogComponent {
  private fb = inject(FormBuilder);
  private eventService = inject(EventService);
  private dialogRef = inject(MatDialogRef<CreateEventDialogComponent>);

  eventForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    category: ['', Validators.required],
    startDate: [null, Validators.required],
    endDate: [null, Validators.required],
    imageUrl: [''] // Added so users can paste a photo link
  }, { validators: CustomValidators.dateRangeValidator });

  onSubmit() {
    if (this.eventForm.valid) {
      this.eventService.saveEvent(this.eventForm.value).subscribe({
        next: () => {
          this.dialogRef.close(true); // Close and tell the parent we succeeded
        },
        error: (err) => this.eventService.showErrorMessage(err.message)
      });
    }
  }


  // Inside your CreateEventDialogComponent class
onCancel(): void {
  this.dialogRef.close();
}
}


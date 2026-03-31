import { Component, Inject, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rsvp-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule
  ],
  templateUrl: './rsvp-dialog.component.html',
  styles: [`
    .dialog-container { padding: 10px; min-width: 350px; }
    mat-form-field { width: 100%; margin-bottom: 10px; }
    .event-header { color: #552B9A; margin-bottom: 20px; }
    .actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }
  `]
})
export class RsvpDialogComponent {
  private dialogRef = inject(MatDialogRef<RsvpDialogComponent>);

  // This is how we receive the event name and details from the click
  constructor(@Inject(MAT_DIALOG_DATA) public data: { eventTitle: string }) {}

  onConfirm(form: NgForm) {
    if (form.valid) {
      // Send the form data back to the caller
      this.dialogRef.close(form.value);
    }
  }
}

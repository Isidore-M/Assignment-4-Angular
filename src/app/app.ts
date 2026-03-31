import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RsvpFormComponent } from './Components/rsvp-form/rsvp-form.component/rsvp-form.component';
import { EventFormComponent } from './Components/event-form/event-form.component/event-form.component';
import { EventListComponent } from './Components/event-list.component/event-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatToolbarModule,
    RsvpFormComponent,
    EventFormComponent,
    EventListComponent // Add to imports
  ],
  template: `
    <mat-toolbar color="primary" class="mat-elevation-z6">
      <span>Event Manager Pro</span>
    </mat-toolbar>

    <main class="main-content">
      <div class="input-container">
        <div class="form-section">
          <app-rsvp-form></app-rsvp-form>
        </div>

        <div class="form-section">
          <app-event-form></app-event-form>
        </div>
      </div>

      <div class="divider"></div>

      <div class="list-container">
        <h2 class="section-title">Upcoming Events</h2>
        <app-event-list></app-event-list>
      </div>
    </main>
  `,
  styles: [`
    .main-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 40px 20px;
      background-color: #fafafa;
      min-height: 100vh;
    }

    .input-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
      width: 100%;
      max-width: 600px;
      margin-bottom: 40px;
    }

    .form-section {
      width: 100%;
      padding: 24px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 3px 1px -2px rgba(0,0,0,.2),
                  0 2px 2px 0 rgba(0,0,0,.14),
                  0 1px 5px 0 rgba(0,0,0,.12);
    }

    .list-container {
      width: 100%;
      max-width: 1200px; /* Wider for the grid list */
    }

    .section-title {
      text-align: center;
      color: #3f51b5;
      font-family: Roboto, sans-serif;
      margin-bottom: 24px;
    }

    .divider {
      width: 100%;
      max-width: 800px;
      height: 1px;
      background-color: #e0e0e0;
      margin: 20px 0 40px 0;
    }

    mat-toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
    }
  `]
})
export class AppComponent {
  // Logic-free root component
}

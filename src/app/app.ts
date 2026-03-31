import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { RsvpFormComponent } from './Components/rsvp-form/rsvp-form.component/rsvp-form.component';
import { EventFormComponent } from './Components/event-form/event-form.component/event-form.component';
import { EventListComponent } from './Components/event-list.component/event-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    RsvpFormComponent,
    EventFormComponent,
    EventListComponent
  ],
  template: `
    <header class="header-nav">
      <div class="nav-content">
        <div class="logo">even <span class="bold">now</span></div>
        <div class="spacer"></div>
        <div class="nav-actions">
          <button mat-stroked-button class="nav-btn-outline">RSVP TO EVENT</button>
          <button mat-flat-button class="nav-btn-solid">Create an event</button>
        </div>
      </div>
    </header>

    <main class="main-content">
      <section class="admin-section">
        <div class="form-wrapper">
          <app-rsvp-form></app-rsvp-form>
        </div>
        <div class="form-wrapper">
          <app-event-form></app-event-form>
        </div>
      </section>

      <section class="display-section">
        <app-event-list></app-event-list>
      </section>
    </main>
  `,
  styles: [`
    :host {
      --brand-purple: #7B57D1;
      --deep-purple: #552B9A;
      --bg-lavender: #EBE9F5;
      display: block;
    }

    /* Header Styling */
    .header-nav {
      height: 80px;
      background: white;
      display: flex;
      align-items: center;
      padding: 0 5%;
      border-bottom: 1px solid #eee;
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .nav-content {
      width: 100%;
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      align-items: center;
    }

    .logo {
      font-size: 24px;
      font-family: 'Inter', sans-serif;
      letter-spacing: -1px;
      color: #000;
    }

    .bold { font-weight: 800; }
    .spacer { flex: 1; }

    /* Button Styling to match screenshot */
    .nav-btn-outline {
      border: 2px solid #000 !important;
      border-radius: 0 !important;
      font-weight: 600;
      height: 48px;
      margin-right: 15px;
    }

    .nav-btn-solid {
      background-color: var(--brand-purple) !important;
      color: white !important;
      border-radius: 4px !important;
      font-weight: 500;
      height: 48px;
      padding: 0 25px;
    }

    /* Layout Containers */
    .main-content {
      background-color: white;
      min-height: 100vh;
    }

    .admin-section {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 30px;
      padding: 60px 20px;
      background: #fff;
    }

    .form-wrapper {
      width: 100%;
      max-width: 550px;
      /* Subtle shadow instead of heavy material elevation */
      border: 1px solid #f0f0f0;
      border-radius: 12px;
      padding: 20px;
    }

    .display-section {
      width: 100%;
      /* This section gets the lavender background from the design */
      background-color: var(--bg-lavender);
    }

    @media (max-width: 768px) {
      .header-nav { padding: 0 20px; }
      .nav-btn-outline { display: none; } /* Simplify for mobile */
    }
  `]
})
export class AppComponent {}

import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EventListComponent } from './Components/event-list.component/event-list.component';
import { CreateEventDialogComponent } from './Components/create-event-dialog/create-event-dialog';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatDialogModule,
    EventListComponent
  ],
  template: `
    <header class="header-nav">
      <div class="nav-content">
        <div class="logo">even <span class="bold">now</span></div>
        <div class="spacer"></div>
        <div class="nav-actions">

          <button mat-flat-button class="nav-btn-solid" (click)="openCreateEvent()">
            CREATE AN EVENT
          </button>
        </div>
      </div>
    </header>

    <main class="main-content">
      <section class="hero-section">
        <div class="hero-text">
          <h1 class="main-title">Events on your Area this week</h1>
          <p class="subtitle">
            Discover local experiences, workshops, and social gatherings happening near you.
            Join the community and make every moment count.
          </p>
        </div>
      </section>

      <section class="featured-event">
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

    .header-nav {
      height: 85px;
      background: white;
      display: flex;
      align-items: center;
      padding: 0 5%;
      position: sticky;
      top: 0;
      z-index: 1000;
      border-bottom: 1px solid rgba(0,0,0,0.05);
    }

    .nav-content {
      width: 100%;
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      align-items: center;
    }

    .logo {
      font-size: 26px;
      font-family: 'Inter', sans-serif;
      letter-spacing: -1.5px;
      color: #000;
    }

    .bold { font-weight: 800; }
    .spacer { flex: 1; }

    .nav-btn-outline {
      border: 2px solid #000 !important;
      border-radius: 0 !important;
      font-weight: 600;
      height: 48px;
      margin-right: 15px;
      padding: 0 25px !important;
    }

    .nav-btn-solid {
      background-color: var(--brand-purple) !important;
      color: white !important;
      border-radius: 4px !important;
      font-weight: 500;
      height: 48px;
      padding: 0 30px !important;
    }

    /* Hero Section Styling */
    .hero-section {
      padding: 60px 5% 20px 5%;
      background-color: #fff;
      display: flex;
      justify-content: flex-start;
    }

    .hero-text {
      max-width: 800px;
    }

    .main-title {
      font-size: 48px;
      font-weight: 700;
      color: #000;
      margin-bottom: 15px;
      letter-spacing: -1px;
      line-height: 1.1;
    }

    .subtitle {
      font-size: 16px;
      color: #666;
      line-height: 1.6;
      max-width: 600px;
    }

    .display-section {
      width: 100%;
      background-color: var(--bg-lavender);
    }

    @media (max-width: 768px) {
      .main-title { font-size: 32px; }
      .nav-btn-outline { display: none; }
    }
  `]
})
export class AppComponent {
  private dialog = inject(MatDialog);

  openCreateEvent() {
    this.dialog.open(CreateEventDialogComponent, {
      width: '550px',
      panelClass: 'modern-dialog',
      autoFocus: false // Prevents the dialog from focusing the first input automatically
    });
  }
}

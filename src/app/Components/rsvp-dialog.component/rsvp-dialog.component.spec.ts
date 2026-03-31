import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RsvpDialogComponent } from './rsvp-dialog.component';

describe('RsvpDialogComponent', () => {
  let component: RsvpDialogComponent;
  let fixture: ComponentFixture<RsvpDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RsvpDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RsvpDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

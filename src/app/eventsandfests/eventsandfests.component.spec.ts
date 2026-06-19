import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventsandfestsComponent } from './eventsandfests.component';

describe('EventsandfestsComponent', () => {
  let component: EventsandfestsComponent;
  let fixture: ComponentFixture<EventsandfestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EventsandfestsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EventsandfestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

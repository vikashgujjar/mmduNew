import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementhighlightsComponent } from './placementhighlights.component';

describe('PlacementhighlightsComponent', () => {
  let component: PlacementhighlightsComponent;
  let fixture: ComponentFixture<PlacementhighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlacementhighlightsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlacementhighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

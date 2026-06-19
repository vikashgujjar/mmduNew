import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementtestimonialComponent } from './placementtestimonial.component';

describe('PlacementtestimonialComponent', () => {
  let component: PlacementtestimonialComponent;
  let fixture: ComponentFixture<PlacementtestimonialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlacementtestimonialComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlacementtestimonialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

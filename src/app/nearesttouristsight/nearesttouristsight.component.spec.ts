import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NearesttouristsightComponent } from './nearesttouristsight.component';

describe('NearesttouristsightComponent', () => {
  let component: NearesttouristsightComponent;
  let fixture: ComponentFixture<NearesttouristsightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NearesttouristsightComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NearesttouristsightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

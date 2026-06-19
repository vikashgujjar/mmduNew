import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarreFormComponent } from './carre-form.component';

describe('CarreFormComponent', () => {
  let component: CarreFormComponent;
  let fixture: ComponentFixture<CarreFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CarreFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CarreFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

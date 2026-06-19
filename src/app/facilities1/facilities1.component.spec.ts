import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Facilities1Component } from './facilities1.component';

describe('Facilities1Component', () => {
  let component: Facilities1Component;
  let fixture: ComponentFixture<Facilities1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Facilities1Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Facilities1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

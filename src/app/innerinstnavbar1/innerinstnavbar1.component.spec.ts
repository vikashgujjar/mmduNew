import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Innerinstnavbar1Component } from './innerinstnavbar1.component';

describe('Innerinstnavbar1Component', () => {
  let component: Innerinstnavbar1Component;
  let fixture: ComponentFixture<Innerinstnavbar1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Innerinstnavbar1Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Innerinstnavbar1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

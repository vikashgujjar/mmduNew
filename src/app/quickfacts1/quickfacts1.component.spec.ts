import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Quickfacts1Component } from './quickfacts1.component';

describe('Quickfacts1Component', () => {
  let component: Quickfacts1Component;
  let fixture: ComponentFixture<Quickfacts1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Quickfacts1Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Quickfacts1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

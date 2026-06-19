import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternalinstsliderComponent } from './internalinstslider.component';

describe('InternalinstsliderComponent', () => {
  let component: InternalinstsliderComponent;
  let fixture: ComponentFixture<InternalinstsliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InternalinstsliderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InternalinstsliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

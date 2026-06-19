import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternaldeptsliderComponent } from './internaldeptslider.component';

describe('InternaldeptsliderComponent', () => {
  let component: InternaldeptsliderComponent;
  let fixture: ComponentFixture<InternaldeptsliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InternaldeptsliderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InternaldeptsliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextsliderComponent } from './textslider.component';

describe('TextsliderComponent', () => {
  let component: TextsliderComponent;
  let fixture: ComponentFixture<TextsliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TextsliderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TextsliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstoverviewComponent } from './instoverview.component';

describe('InstoverviewComponent', () => {
  let component: InstoverviewComponent;
  let fixture: ComponentFixture<InstoverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InstoverviewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InstoverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

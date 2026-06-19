import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DivyangComponent } from './divyang.component';

describe('DivyangComponent', () => {
  let component: DivyangComponent;
  let fixture: ComponentFixture<DivyangComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DivyangComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DivyangComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptinnernavbarComponent } from './deptinnernavbar.component';

describe('DeptinnernavbarComponent', () => {
  let component: DeptinnernavbarComponent;
  let fixture: ComponentFixture<DeptinnernavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeptinnernavbarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeptinnernavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

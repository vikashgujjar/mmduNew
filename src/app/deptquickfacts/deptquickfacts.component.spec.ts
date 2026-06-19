import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptquickfactsComponent } from './deptquickfacts.component';

describe('DeptquickfactsComponent', () => {
  let component: DeptquickfactsComponent;
  let fixture: ComponentFixture<DeptquickfactsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeptquickfactsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeptquickfactsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

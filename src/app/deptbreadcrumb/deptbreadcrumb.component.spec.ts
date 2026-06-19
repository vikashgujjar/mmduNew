import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeptbreadcrumbComponent } from './deptbreadcrumb.component';

describe('DeptbreadcrumbComponent', () => {
  let component: DeptbreadcrumbComponent;
  let fixture: ComponentFixture<DeptbreadcrumbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeptbreadcrumbComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeptbreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

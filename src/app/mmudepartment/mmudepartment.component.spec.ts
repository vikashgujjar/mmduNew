import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MmudepartmentComponent } from './mmudepartment.component';

describe('MmudepartmentComponent', () => {
  let component: MmudepartmentComponent;
  let fixture: ComponentFixture<MmudepartmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MmudepartmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MmudepartmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

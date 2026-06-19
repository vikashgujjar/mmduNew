import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstourdepartmentsComponent } from './instourdepartments.component';

describe('InstourdepartmentsComponent', () => {
  let component: InstourdepartmentsComponent;
  let fixture: ComponentFixture<InstourdepartmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InstourdepartmentsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InstourdepartmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

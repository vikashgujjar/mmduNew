import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampusfacilitiesComponent } from './campusfacilities.component';

describe('CampusfacilitiesComponent', () => {
  let component: CampusfacilitiesComponent;
  let fixture: ComponentFixture<CampusfacilitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampusfacilitiesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampusfacilitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

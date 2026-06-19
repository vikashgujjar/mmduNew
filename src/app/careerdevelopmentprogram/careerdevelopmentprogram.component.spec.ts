import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CareerdevelopmentprogramComponent } from './careerdevelopmentprogram.component';

describe('CareerdevelopmentprogramComponent', () => {
  let component: CareerdevelopmentprogramComponent;
  let fixture: ComponentFixture<CareerdevelopmentprogramComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CareerdevelopmentprogramComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CareerdevelopmentprogramComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

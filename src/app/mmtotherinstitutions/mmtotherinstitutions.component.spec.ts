import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MmtotherinstitutionsComponent } from './mmtotherinstitutions.component';

describe('MmtotherinstitutionsComponent', () => {
  let component: MmtotherinstitutionsComponent;
  let fixture: ComponentFixture<MmtotherinstitutionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MmtotherinstitutionsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MmtotherinstitutionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

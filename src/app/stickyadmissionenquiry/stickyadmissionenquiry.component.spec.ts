import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StickyadmissionenquiryComponent } from './stickyadmissionenquiry.component';

describe('StickyadmissionenquiryComponent', () => {
  let component: StickyadmissionenquiryComponent;
  let fixture: ComponentFixture<StickyadmissionenquiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StickyadmissionenquiryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StickyadmissionenquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

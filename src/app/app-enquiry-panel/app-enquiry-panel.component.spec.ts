import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppEnquiryPanelComponent } from './app-enquiry-panel.component';

describe('AppEnquiryPanelComponent', () => {
  let component: AppEnquiryPanelComponent;
  let fixture: ComponentFixture<AppEnquiryPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppEnquiryPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppEnquiryPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultancytextComponent } from './consultancytext.component';

describe('ConsultancytextComponent', () => {
  let component: ConsultancytextComponent;
  let fixture: ComponentFixture<ConsultancytextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConsultancytextComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsultancytextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CentreofexcellenceComponent } from './centreofexcellence.component';

describe('CentreofexcellenceComponent', () => {
  let component: CentreofexcellenceComponent;
  let fixture: ComponentFixture<CentreofexcellenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CentreofexcellenceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CentreofexcellenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

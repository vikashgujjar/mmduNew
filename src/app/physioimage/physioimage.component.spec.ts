import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhysioimageComponent } from './physioimage.component';

describe('PhysioimageComponent', () => {
  let component: PhysioimageComponent;
  let fixture: ComponentFixture<PhysioimageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PhysioimageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PhysioimageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

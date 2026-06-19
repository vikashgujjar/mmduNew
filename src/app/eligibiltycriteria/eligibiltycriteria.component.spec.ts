import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EligibiltycriteriaComponent } from './eligibiltycriteria.component';

describe('EligibiltycriteriaComponent', () => {
  let component: EligibiltycriteriaComponent;
  let fixture: ComponentFixture<EligibiltycriteriaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EligibiltycriteriaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EligibiltycriteriaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutcomeobjectivesComponent } from './outcomeobjectives.component';

describe('OutcomeobjectivesComponent', () => {
  let component: OutcomeobjectivesComponent;
  let fixture: ComponentFixture<OutcomeobjectivesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OutcomeobjectivesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OutcomeobjectivesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

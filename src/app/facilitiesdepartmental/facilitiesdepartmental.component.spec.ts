import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitiesdepartmentalComponent } from './facilitiesdepartmental.component';

describe('FacilitiesdepartmentalComponent', () => {
  let component: FacilitiesdepartmentalComponent;
  let fixture: ComponentFixture<FacilitiesdepartmentalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FacilitiesdepartmentalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FacilitiesdepartmentalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

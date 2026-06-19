import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListwithtabComponent } from './listwithtab.component';

describe('ListwithtabComponent', () => {
  let component: ListwithtabComponent;
  let fixture: ComponentFixture<ListwithtabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListwithtabComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListwithtabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

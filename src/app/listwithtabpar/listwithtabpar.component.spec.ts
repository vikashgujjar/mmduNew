import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListwithtabparComponent } from './listwithtabpar.component';

describe('ListwithtabparComponent', () => {
  let component: ListwithtabparComponent;
  let fixture: ComponentFixture<ListwithtabparComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListwithtabparComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListwithtabparComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListwithtabnceComponent } from './listwithtabnce.component';

describe('ListwithtabnceComponent', () => {
  let component: ListwithtabnceComponent;
  let fixture: ComponentFixture<ListwithtabnceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListwithtabnceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListwithtabnceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

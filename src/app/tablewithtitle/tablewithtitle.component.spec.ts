import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablewithtitleComponent } from './tablewithtitle.component';

describe('TablewithtitleComponent', () => {
  let component: TablewithtitleComponent;
  let fixture: ComponentFixture<TablewithtitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TablewithtitleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TablewithtitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

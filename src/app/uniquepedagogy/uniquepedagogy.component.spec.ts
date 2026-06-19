import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniquepedagogyComponent } from './uniquepedagogy.component';

describe('UniquepedagogyComponent', () => {
  let component: UniquepedagogyComponent;
  let fixture: ComponentFixture<UniquepedagogyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UniquepedagogyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UniquepedagogyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

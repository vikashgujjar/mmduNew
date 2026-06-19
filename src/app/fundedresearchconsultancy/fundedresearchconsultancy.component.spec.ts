import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundedresearchconsultancyComponent } from './fundedresearchconsultancy.component';

describe('FundedresearchconsultancyComponent', () => {
  let component: FundedresearchconsultancyComponent;
  let fixture: ComponentFixture<FundedresearchconsultancyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FundedresearchconsultancyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FundedresearchconsultancyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

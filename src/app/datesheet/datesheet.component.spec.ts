import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { DatesheetComponent } from './datesheet.component';

describe('DatesheetComponent', () => {
  let component: DatesheetComponent;
  let fixture: ComponentFixture<DatesheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatesheetComponent, HttpClientTestingModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatesheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

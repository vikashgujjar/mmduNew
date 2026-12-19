import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { DatesheetComponent } from './datesheet.component';

describe('DatesheetComponent year dropdown (diagnostic)', () => {
  let component: DatesheetComponent;
  let fixture: ComponentFixture<DatesheetComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatesheetComponent, HttpClientTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(DatesheetComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();

    const initialReq = httpMock.expectOne(r => r.url === '/exam-date-sheet-proxy.php');
    initialReq.flush({ status: true, error: '', data: [] });
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('fires a new request with the new year when the <select> change event fires', () => {
    const select: HTMLSelectElement = fixture.debugElement.query(By.css('select.ds-select')).nativeElement;
    const newYear = component.years.find(y => y !== component.selectedYear)!;

    select.value = String(newYear);
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    const req = httpMock.expectOne(r => r.urlWithParams === `/exam-date-sheet-proxy.php?year=${newYear}`);
    expect(req.request.method).toBe('GET');
    req.flush({ status: true, error: '', data: [] });
  });
});

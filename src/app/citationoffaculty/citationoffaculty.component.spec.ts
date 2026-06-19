import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitationoffacultyComponent } from './citationoffaculty.component';

describe('CitationoffacultyComponent', () => {
  let component: CitationoffacultyComponent;
  let fixture: ComponentFixture<CitationoffacultyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CitationoffacultyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CitationoffacultyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

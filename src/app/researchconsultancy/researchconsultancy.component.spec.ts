import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResearchconsultancyComponent } from './researchconsultancy.component';

describe('ResearchconsultancyComponent', () => {
  let component: ResearchconsultancyComponent;
  let fixture: ComponentFixture<ResearchconsultancyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResearchconsultancyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ResearchconsultancyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

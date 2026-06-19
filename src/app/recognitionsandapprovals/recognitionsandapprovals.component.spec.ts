import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecognitionsandapprovalsComponent } from './recognitionsandapprovals.component';

describe('RecognitionsandapprovalsComponent', () => {
  let component: RecognitionsandapprovalsComponent;
  let fixture: ComponentFixture<RecognitionsandapprovalsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RecognitionsandapprovalsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RecognitionsandapprovalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

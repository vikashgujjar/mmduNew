import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndianstudenttextComponent } from './indianstudenttext.component';

describe('IndianstudenttextComponent', () => {
  let component: IndianstudenttextComponent;
  let fixture: ComponentFixture<IndianstudenttextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndianstudenttextComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IndianstudenttextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

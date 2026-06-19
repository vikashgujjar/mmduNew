import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstitutesocialresponsibilityComponent } from './institutesocialresponsibility.component';

describe('InstitutesocialresponsibilityComponent', () => {
  let component: InstitutesocialresponsibilityComponent;
  let fixture: ComponentFixture<InstitutesocialresponsibilityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InstitutesocialresponsibilityComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InstitutesocialresponsibilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

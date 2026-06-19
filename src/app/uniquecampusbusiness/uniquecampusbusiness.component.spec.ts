import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniquecampusbusinessComponent } from './uniquecampusbusiness.component';

describe('UniquecampusbusinessComponent', () => {
  let component: UniquecampusbusinessComponent;
  let fixture: ComponentFixture<UniquecampusbusinessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UniquecampusbusinessComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UniquecampusbusinessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

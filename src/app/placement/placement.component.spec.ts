import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PLACEMENTComponent } from './placement.component';

describe('PLACEMENTComponent', () => {
  let component: PLACEMENTComponent;
  let fixture: ComponentFixture<PLACEMENTComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PLACEMENTComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PLACEMENTComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StickysocialbarComponent } from './stickysocialbar.component';

describe('StickysocialbarComponent', () => {
  let component: StickysocialbarComponent;
  let fixture: ComponentFixture<StickysocialbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StickysocialbarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StickysocialbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

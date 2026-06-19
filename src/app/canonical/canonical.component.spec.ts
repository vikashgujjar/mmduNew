import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CanonicalComponent } from './canonical.component';

describe('CanonicalComponent', () => {
  let component: CanonicalComponent;
  let fixture: ComponentFixture<CanonicalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CanonicalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CanonicalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

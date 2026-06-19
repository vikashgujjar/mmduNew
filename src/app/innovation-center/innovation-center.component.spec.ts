import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InnovationCenterComponent } from './innovation-center.component';

describe('InnovationCenterComponent', () => {
  let component: InnovationCenterComponent;
  let fixture: ComponentFixture<InnovationCenterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InnovationCenterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InnovationCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

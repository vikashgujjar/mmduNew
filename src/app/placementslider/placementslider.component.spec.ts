import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementsliderComponent } from './placementslider.component';

describe('PlacementsliderComponent', () => {
  let component: PlacementsliderComponent;
  let fixture: ComponentFixture<PlacementsliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlacementsliderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlacementsliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

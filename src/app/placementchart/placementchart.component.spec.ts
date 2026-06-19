import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementchartComponent } from './placementchart.component';

describe('PlacementchartComponent', () => {
  let component: PlacementchartComponent;
  let fixture: ComponentFixture<PlacementchartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlacementchartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlacementchartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

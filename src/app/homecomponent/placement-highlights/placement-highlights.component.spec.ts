import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementHighlightsComponent } from './placement-highlights.component';

describe('PlacementHighlightsComponent', () => {
  let component: PlacementHighlightsComponent;
  let fixture: ComponentFixture<PlacementHighlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlacementHighlightsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlacementHighlightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementtextComponent } from './placementtext.component';

describe('PlacementtextComponent', () => {
  let component: PlacementtextComponent;
  let fixture: ComponentFixture<PlacementtextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlacementtextComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlacementtextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

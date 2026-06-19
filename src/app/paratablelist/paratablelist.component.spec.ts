import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParatablelistComponent } from './paratablelist.component';

describe('ParatablelistComponent', () => {
  let component: ParatablelistComponent;
  let fixture: ComponentFixture<ParatablelistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParatablelistComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ParatablelistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

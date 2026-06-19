import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivitymilestoneComponent } from './activitymilestone.component';

describe('ActivitymilestoneComponent', () => {
  let component: ActivitymilestoneComponent;
  let fixture: ComponentFixture<ActivitymilestoneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ActivitymilestoneComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ActivitymilestoneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

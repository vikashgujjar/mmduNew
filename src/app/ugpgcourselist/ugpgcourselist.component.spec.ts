import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UgpgcourselistComponent } from './ugpgcourselist.component';

describe('UgpgcourselistComponent', () => {
  let component: UgpgcourselistComponent;
  let fixture: ComponentFixture<UgpgcourselistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UgpgcourselistComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UgpgcourselistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

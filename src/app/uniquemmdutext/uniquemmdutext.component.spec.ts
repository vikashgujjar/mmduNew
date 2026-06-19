import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UniquemmdutextComponent } from './uniquemmdutext.component';

describe('UniquemmdutextComponent', () => {
  let component: UniquemmdutextComponent;
  let fixture: ComponentFixture<UniquemmdutextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UniquemmdutextComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UniquemmdutextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

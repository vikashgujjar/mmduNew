import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EContentBlockComponent } from './e-content-block.component';

describe('EContentBlockComponent', () => {
  let component: EContentBlockComponent;
  let fixture: ComponentFixture<EContentBlockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EContentBlockComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EContentBlockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

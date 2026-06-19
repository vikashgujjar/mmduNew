import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChancellorComponent } from './chancellor.component';

describe('ChancellorComponent', () => {
  let component: ChancellorComponent;
  let fixture: ComponentFixture<ChancellorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChancellorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChancellorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

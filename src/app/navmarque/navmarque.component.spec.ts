import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavmarqueComponent } from './navmarque.component';

describe('NavmarqueComponent', () => {
  let component: NavmarqueComponent;
  let fixture: ComponentFixture<NavmarqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NavmarqueComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NavmarqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisCloserCardsComponent } from './dis-closer-cards.component';

describe('DisCloserCardsComponent', () => {
  let component: DisCloserCardsComponent;
  let fixture: ComponentFixture<DisCloserCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DisCloserCardsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DisCloserCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

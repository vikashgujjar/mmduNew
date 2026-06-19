import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MmdujournalsComponent } from './mmdujournals.component';

describe('MmdujournalsComponent', () => {
  let component: MmdujournalsComponent;
  let fixture: ComponentFixture<MmdujournalsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MmdujournalsComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MmdujournalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

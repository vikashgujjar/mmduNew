import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Internalpageheader3Component } from './internalpageheader3.component';

describe('Internalpageheader3Component', () => {
  let component: Internalpageheader3Component;
  let fixture: ComponentFixture<Internalpageheader3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Internalpageheader3Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Internalpageheader3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Internalpageheader2Component } from './internalpageheader2.component';

describe('Internalpageheader2Component', () => {
  let component: Internalpageheader2Component;
  let fixture: ComponentFixture<Internalpageheader2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Internalpageheader2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Internalpageheader2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

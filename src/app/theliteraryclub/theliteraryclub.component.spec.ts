import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TheliteraryclubComponent } from './theliteraryclub.component';

describe('TheliteraryclubComponent', () => {
  let component: TheliteraryclubComponent;
  let fixture: ComponentFixture<TheliteraryclubComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TheliteraryclubComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TheliteraryclubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

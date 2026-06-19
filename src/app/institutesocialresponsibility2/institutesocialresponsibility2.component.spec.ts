import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Institutesocialresponsibility2Component } from './institutesocialresponsibility2.component';

describe('Institutesocialresponsibility2Component', () => {
  let component: Institutesocialresponsibility2Component;
  let fixture: ComponentFixture<Institutesocialresponsibility2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Institutesocialresponsibility2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Institutesocialresponsibility2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

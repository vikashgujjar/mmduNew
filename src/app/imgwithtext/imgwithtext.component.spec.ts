import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImgwithtextComponent } from './imgwithtext.component';

describe('ImgwithtextComponent', () => {
  let component: ImgwithtextComponent;
  let fixture: ComponentFixture<ImgwithtextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ImgwithtextComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ImgwithtextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

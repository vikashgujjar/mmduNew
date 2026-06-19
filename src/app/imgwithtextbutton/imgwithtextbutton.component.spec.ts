import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImgwithtextbuttonComponent } from './imgwithtextbutton.component';

describe('ImgwithtextbuttonComponent', () => {
  let component: ImgwithtextbuttonComponent;
  let fixture: ComponentFixture<ImgwithtextbuttonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ImgwithtextbuttonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ImgwithtextbuttonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

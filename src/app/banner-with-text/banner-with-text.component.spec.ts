import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BannerWithTextComponent } from './banner-with-text.component';

describe('BannerWithTextComponent', () => {
  let component: BannerWithTextComponent;
  let fixture: ComponentFixture<BannerWithTextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BannerWithTextComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BannerWithTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

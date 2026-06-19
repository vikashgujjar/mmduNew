import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FounderchancellorComponent } from './founderchancellor.component';

describe('FounderchancellorComponent', () => {
  let component: FounderchancellorComponent;
  let fixture: ComponentFixture<FounderchancellorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FounderchancellorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FounderchancellorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

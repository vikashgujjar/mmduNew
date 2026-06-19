import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConvocationTabsComponent } from './convocation-tabs.component';

describe('ConvocationTabsComponent', () => {
  let component: ConvocationTabsComponent;
  let fixture: ComponentFixture<ConvocationTabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConvocationTabsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConvocationTabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

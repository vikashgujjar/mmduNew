import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InnerinstnavbarComponent } from './innerinstnavbar.component';

describe('InnerinstnavbarComponent', () => {
  let component: InnerinstnavbarComponent;
  let fixture: ComponentFixture<InnerinstnavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InnerinstnavbarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InnerinstnavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

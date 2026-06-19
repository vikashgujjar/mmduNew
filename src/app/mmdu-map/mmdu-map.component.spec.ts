import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MmduMapComponent } from './mmdu-map.component';

describe('MmduMapComponent', () => {
  let component: MmduMapComponent;
  let fixture: ComponentFixture<MmduMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MmduMapComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MmduMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

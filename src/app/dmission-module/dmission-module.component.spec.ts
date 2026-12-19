import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DmissionModuleComponent } from './dmission-module.component';

describe('DmissionModuleComponent', () => {
  let component: DmissionModuleComponent;
  let fixture: ComponentFixture<DmissionModuleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DmissionModuleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DmissionModuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

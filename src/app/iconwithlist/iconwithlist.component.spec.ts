import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconwithlistComponent } from './iconwithlist.component';

describe('IconwithlistComponent', () => {
  let component: IconwithlistComponent;
  let fixture: ComponentFixture<IconwithlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IconwithlistComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IconwithlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

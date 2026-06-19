import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstheaderComponent } from './instheader.component';

describe('InstheaderComponent', () => {
  let component: InstheaderComponent;
  let fixture: ComponentFixture<InstheaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InstheaderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InstheaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

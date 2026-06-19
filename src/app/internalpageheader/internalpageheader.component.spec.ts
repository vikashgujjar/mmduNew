import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternalpageheaderComponent } from './internalpageheader.component';

describe('InternalpageheaderComponent', () => {
  let component: InternalpageheaderComponent;
  let fixture: ComponentFixture<InternalpageheaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InternalpageheaderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InternalpageheaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

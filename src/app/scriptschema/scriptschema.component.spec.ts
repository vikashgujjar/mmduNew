import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScriptschemaComponent } from './scriptschema.component';

describe('ScriptschemaComponent', () => {
  let component: ScriptschemaComponent;
  let fixture: ComponentFixture<ScriptschemaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScriptschemaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScriptschemaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

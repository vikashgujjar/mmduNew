import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampusInviteComponent } from './campus-invite.component';

describe('CampusInviteComponent', () => {
  let component: CampusInviteComponent;
  let fixture: ComponentFixture<CampusInviteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CampusInviteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CampusInviteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

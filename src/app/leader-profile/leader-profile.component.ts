import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-leader-profile',
  templateUrl: './leader-profile.component.html',
  styleUrls: ['./leader-profile.component.css']
})
export class LeaderProfileComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {
  }

}

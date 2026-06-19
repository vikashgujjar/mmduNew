import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-activitymilestone',
  templateUrl: './activitymilestone.component.html',
  styleUrls: ['./activitymilestone.component.css']
})
export class ActivitymilestoneComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-campusfacilities',
  templateUrl: './campusfacilities.component.html',
  styleUrls: ['./campusfacilities.component.css']
})
export class CampusfacilitiesComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

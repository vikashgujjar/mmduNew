import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-instourdepartments',
  templateUrl: './instourdepartments.component.html',
  styleUrls: ['./instourdepartments.component.css']
})
export class InstourdepartmentsComponent implements OnInit {
  @Input() componentData:any=[];


  constructor() { }

  ngOnInit(): void {
  }

}

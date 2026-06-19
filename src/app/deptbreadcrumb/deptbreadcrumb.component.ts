import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-deptbreadcrumb',
  templateUrl: './deptbreadcrumb.component.html',
  styleUrls: ['./deptbreadcrumb.component.css']
})
export class DeptbreadcrumbComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

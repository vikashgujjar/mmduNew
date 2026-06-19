import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-listwithtabpar',
  templateUrl: './listwithtabpar.component.html',
  styleUrls: ['./listwithtabpar.component.css']
})
export class ListwithtabparComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

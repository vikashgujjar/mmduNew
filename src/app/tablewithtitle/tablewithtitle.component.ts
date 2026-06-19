import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-tablewithtitle',
  templateUrl: './tablewithtitle.component.html',
  styleUrls: ['./tablewithtitle.component.css']
})
export class TablewithtitleComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

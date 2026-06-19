import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-listwithtabnce',
  templateUrl: './listwithtabnce.component.html',
  styleUrls: ['./listwithtabnce.component.css']
})
export class ListwithtabnceComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

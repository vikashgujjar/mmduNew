import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-instoverview',
  templateUrl: './instoverview.component.html',
  styleUrls: ['./instoverview.component.css']
})
export class InstoverviewComponent implements OnInit {
  @Input() componentData:any=[];

  constructor() { }

  ngOnInit(): void {
  }

}

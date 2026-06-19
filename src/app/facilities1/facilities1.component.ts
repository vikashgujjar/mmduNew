// import { Component, Input, OnInit } from '@angular/core';
import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';


@Component({
  selector: 'app-facilities1',
  templateUrl: './facilities1.component.html',
  styleUrls: ['./facilities1.component.css']
})
export class Facilities1Component implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

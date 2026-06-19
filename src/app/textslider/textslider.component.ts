import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-textslider',
  templateUrl: './textslider.component.html',
  styleUrls: ['./textslider.component.css']
})
export class TextsliderComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

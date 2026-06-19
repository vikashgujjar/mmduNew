import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-overview1',
  templateUrl: './overview1.component.html',
  styleUrls: ['./overview1.component.css']
})
export class Overview1Component implements OnInit {
  @Input() componentData:any=[];

  constructor() { }

  ngOnInit(): void {
  }

}

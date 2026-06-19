import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-paratablelist',
  templateUrl: './paratablelist.component.html',
  styleUrls: ['./paratablelist.component.css']
})
export class ParatablelistComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }
  
}

import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-innerinstnavbar',
  templateUrl: './innerinstnavbar.component.html',
  styleUrls: ['./innerinstnavbar.component.css']
})
export class InnerinstnavbarComponent implements OnInit {
  @Input() componentData:any=[];


  constructor() { }

  ngOnInit(): void {
    





  }

}

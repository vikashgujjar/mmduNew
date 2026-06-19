import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-indianstudenttext',
  templateUrl: './indianstudenttext.component.html',
  styleUrls: ['./indianstudenttext.component.css']
})
export class IndianstudenttextComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }
 
  ngOnInit(): void {
  }

}

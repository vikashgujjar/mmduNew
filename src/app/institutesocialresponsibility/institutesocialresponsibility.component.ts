import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-institutesocialresponsibility',
  templateUrl: './institutesocialresponsibility.component.html',
  styleUrls: ['./institutesocialresponsibility.component.css']
})
export class InstitutesocialresponsibilityComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

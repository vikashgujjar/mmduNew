import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-outcomeobjectives',
  templateUrl: './outcomeobjectives.component.html',
  styleUrls: ['./outcomeobjectives.component.css']
})
export class OutcomeobjectivesComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

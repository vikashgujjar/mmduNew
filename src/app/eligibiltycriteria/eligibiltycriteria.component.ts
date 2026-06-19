import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-eligibiltycriteria',
  templateUrl: './eligibiltycriteria.component.html',
  styleUrls: ['./eligibiltycriteria.component.css']
})
export class EligibiltycriteriaComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

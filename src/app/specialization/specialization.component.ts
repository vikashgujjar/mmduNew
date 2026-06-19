import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-specialization',
  templateUrl: './specialization.component.html',
  styleUrls: ['./specialization.component.css']
})
export class SpecializationComponent implements OnInit {
  @Input() componentData:any=[];

  constructor() { }

  ngOnInit(): void {
  }

}

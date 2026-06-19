import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-mmtotherinstitutions',
  templateUrl: './mmtotherinstitutions.component.html',
  styleUrls: ['./mmtotherinstitutions.component.css']
})
export class MmtotherinstitutionsComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

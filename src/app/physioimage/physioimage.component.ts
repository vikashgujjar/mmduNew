import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-physioimage',
  templateUrl: './physioimage.component.html',
  styleUrls: ['./physioimage.component.css']
})
export class PhysioimageComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

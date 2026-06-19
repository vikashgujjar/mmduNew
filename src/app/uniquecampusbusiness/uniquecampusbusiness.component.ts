import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-uniquecampusbusiness',
  templateUrl: './uniquecampusbusiness.component.html',
  styleUrls: ['./uniquecampusbusiness.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class UniquecampusbusinessComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

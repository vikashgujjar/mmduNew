import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class TableComponent implements OnInit {
  @Input() componentData:any=[];

  constructor() { }

  ngOnInit(): void {
  }

}

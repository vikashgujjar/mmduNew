import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quickfacts',
  templateUrl: './quickfacts.component.html',
  styleUrls: ['./quickfacts.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class QuickfactsComponent implements OnInit {
  @Input() componentData:any=[];

  constructor() { }

  ngOnInit(): void {
  }

}

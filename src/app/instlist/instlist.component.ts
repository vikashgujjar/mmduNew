import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-instlist',
  templateUrl: './instlist.component.html',
  styleUrls: ['./instlist.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class InstlistComponent implements OnInit {
  @Input() componentData:any=[];

  constructor() { }

  ngOnInit(): void {
  }

}

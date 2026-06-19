import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recruiters',
  templateUrl: './recruiters.component.html',
  styleUrls: ['./recruiters.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class RecruitersComponent implements OnInit {
  @Input() componentData:any=[];


  constructor() { }

  ngOnInit(): void {
  }

}

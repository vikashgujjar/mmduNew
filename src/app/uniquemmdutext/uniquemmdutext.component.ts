import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-uniquemmdutext',
  templateUrl: './uniquemmdutext.component.html',
  styleUrls: ['./uniquemmdutext.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class UniquemmdutextComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

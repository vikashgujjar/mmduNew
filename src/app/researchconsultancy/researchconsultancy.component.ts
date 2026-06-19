import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-researchconsultancy',
  templateUrl: './researchconsultancy.component.html',
  styleUrls: ['./researchconsultancy.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ResearchconsultancyComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

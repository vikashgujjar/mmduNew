import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-consultancytext',
  templateUrl: './consultancytext.component.html',
  styleUrls: ['./consultancytext.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ConsultancytextComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {
  }

}

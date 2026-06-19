import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-uniquepedagogy',
  templateUrl: './uniquepedagogy.component.html',
  styleUrls: ['./uniquepedagogy.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class UniquepedagogyComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {
  }

}

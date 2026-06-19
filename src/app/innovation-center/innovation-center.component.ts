import { Component, Input, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-innovation-center',
  templateUrl: './innovation-center.component.html',
  styleUrls: ['./innovation-center.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class InnovationCenterComponent implements OnInit {

  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {
  }

}

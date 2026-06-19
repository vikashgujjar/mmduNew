import { Component, Input, OnInit, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';

import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-chancellor',
  templateUrl: './chancellor.component.html',
  styleUrls: ['./chancellor.component.css'],
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ChancellorComponent implements OnInit {
  @Input() componentData:any=[];
  public cacheBuster: number = Math.floor(Math.random() * 10000);
  public innerWidth: any;
  constructor() { }

  ngOnInit(): void {
  }

}

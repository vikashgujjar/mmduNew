import { Component, Input, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-banner-with-text',
  templateUrl: './banner-with-text.component.html',
  styleUrls: ['./banner-with-text.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class BannerWithTextComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {
  }

}

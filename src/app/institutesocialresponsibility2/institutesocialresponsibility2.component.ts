import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-institutesocialresponsibility2',
  templateUrl: './institutesocialresponsibility2.component.html',
  styleUrls: ['./institutesocialresponsibility2.component.css'],
  standalone: true,
  imports: [CommonModule, CarouselModule]
})
export class Institutesocialresponsibility2Component implements OnInit {
  @Input() componentData: any = [];
  
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
    navSpeed: 700,
    navText: ['<i class="fa fa-chevron-left"></i>', '<i class="fa fa-chevron-right"></i>'],
    responsive: {
      0: { items: 1 }
    },
    nav: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true
  };

  constructor() { }

  ngOnInit(): void {
  }

}

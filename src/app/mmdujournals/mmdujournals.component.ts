import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-mmdujournals',
  templateUrl: './mmdujournals.component.html',
  styleUrls: ['./mmdujournals.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule, CarouselModule]
})
export class MmdujournalsComponent implements OnInit {
  @Input() componentData: any = [];
  pageUrl: any;
  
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

  constructor(private router: Router) {
    this.pageUrl = this.router.url;
    console.log(this.pageUrl);
  }

  ngOnInit(): void {
  }

}

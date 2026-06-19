import { Component, Input, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ScriptLoaderService } from '../script-loader.service';

@Component({
  selector: 'app-placementtestimonial',
  templateUrl: './placementtestimonial.component.html',
  styleUrls: ['./placementtestimonial.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class PlacementtestimonialComponent implements OnInit, AfterViewInit {
  @Input() componentData: any = [];
  pageUrl: any;

  constructor(
    private router: Router,
    private scriptLoader: ScriptLoaderService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.pageUrl = this.router.url;
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.scriptLoader.loadBootstrap().then(() => {
      const bs = (window as any).bootstrap;
      if (!bs?.Carousel) return;
      ['carouselExampleControls', 'carouselExampleControls1'].forEach(id => {
        const el = document.getElementById(id);
        if (el && !bs.Carousel.getInstance(el)) {
          new bs.Carousel(el, { ride: true, interval: 3000 });
        }
      });
    });
  }
}

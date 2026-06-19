import { Component, Input, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, NgOptimizedImage, isPlatformBrowser } from '@angular/common';
import { ScriptLoaderService } from '../script-loader.service';

@Component({
  selector: 'app-nearesttouristsight',
  templateUrl: './nearesttouristsight.component.html',
  styleUrls: ['./nearesttouristsight.component.css']
})
export class NearesttouristsightComponent implements OnInit, AfterViewInit {
  @Input() componentData: any = [];

  constructor(
    private scriptLoader: ScriptLoaderService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.scriptLoader.loadBootstrap().then(() => {
      const bs = (window as any).bootstrap;
      if (!bs?.Carousel) return;
      const el = document.getElementById('goldenTempleCarousel');
      if (el && !bs.Carousel.getInstance(el)) {
        new bs.Carousel(el, { ride: true, interval: 3000 });
      }
    });
  }
}

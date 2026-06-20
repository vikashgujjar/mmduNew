import { Component, Input, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ScriptLoaderService } from '../script-loader.service';

@Component({
  selector: 'app-internalinstslider',
  templateUrl: './internalinstslider.component.html',
  styleUrls: ['./internalinstslider.component.css']
})
export class InternalinstsliderComponent implements OnInit, AfterViewInit {
  @Input() componentData: any = [];

  constructor(
    private scriptLoader: ScriptLoaderService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // Load NPF widget only after user interaction — forms are below fold
    window.addEventListener('scroll', () => this.scriptLoader.loadNPFWidgetScript(),
      { passive: true, once: true });

    // Init Bootstrap carousel
    this.scriptLoader.loadBootstrap().then(() => {
      const bs = (window as any).bootstrap;
      if (!bs?.Carousel) return;
      const el = document.getElementById('myCarousel');
      if (el && !bs.Carousel.getInstance(el)) {
        new bs.Carousel(el, { ride: true, interval: 4000 });
      }
    });
  }
}

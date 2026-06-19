import { Component, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ScriptLoaderService } from '../script-loader.service';

@Component({
  selector: 'app-placementhighlights',
  templateUrl: './placementhighlights.component.html',
  styleUrls: ['./placementhighlights.component.css']
})
export class PlacementhighlightsComponent implements OnInit, AfterViewInit {
  public cacheBuster: number = Math.floor(Math.random() * 10000);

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
      const el = document.getElementById('carouselExample');
      if (el && !bs.Carousel.getInstance(el)) {
        new bs.Carousel(el, { ride: true, interval: 9000 });
      }
    });
  }
}

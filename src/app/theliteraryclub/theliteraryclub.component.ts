import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, Input, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { ScriptLoaderService } from '../script-loader.service';

@Component({
  selector: 'app-theliteraryclub',
  templateUrl: './theliteraryclub.component.html',
  styleUrls: ['./theliteraryclub.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class TheliteraryclubComponent implements OnInit, AfterViewInit {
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
      const el = document.getElementById('literaryCarousel');
      if (el && !bs.Carousel.getInstance(el)) {
        new bs.Carousel(el, { ride: true, interval: 3000 });
      }
    });
  }
}

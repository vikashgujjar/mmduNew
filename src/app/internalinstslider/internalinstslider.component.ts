import { Component, Input, OnInit, AfterViewInit, Inject, PLATFORM_ID, ElementRef } from '@angular/core';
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
    private elementRef: ElementRef<HTMLElement>,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // Load the NPF widget once its container is about to enter the viewport
    // instead of waiting on a generic window 'scroll' event. The old scroll
    // listener meant the form stayed blank until the user happened to scroll,
    // making it look slow/broken when it was already visible on load.
    const formEl = this.elementRef.nativeElement.querySelector('.npf_wgts');
    if (formEl && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        if (entries.some(e => e.isIntersecting)) {
          this.scriptLoader.loadNPFWidgetScript();
          obs.disconnect();
        }
      }, { rootMargin: '300px' });
      observer.observe(formEl);
    } else {
      this.scriptLoader.loadNPFWidgetScript();
    }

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

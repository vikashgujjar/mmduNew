import { Component, Input, AfterViewInit, NgZone, Inject, PLATFORM_ID, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { ScriptLoaderService } from '../../script-loader.service';

declare var $: any;

@Component({
  selector: 'app-placement-highlights',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './placement-highlights.component.html',
  styleUrl: './placement-highlights.component.css'
})
export class PlacementHighlightsComponent implements AfterViewInit {
  @Input() componentData: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone,
    private el: ElementRef,
    private cdr: ChangeDetectorRef,
    private scriptLoader: ScriptLoaderService
  ) { }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        if ((window as any).requestIdleCallback) {
          (window as any).requestIdleCallback(() => this.safeInitOwlCarousel());
        } else {
          this.safeInitOwlCarousel();
        }
      });
    }
  }

  private async safeInitOwlCarousel() {
    try {
      await this.scriptLoader.loadJQuery();

      if (!($.fn as any).owlCarousel) {
        await this.scriptLoader.loadJQueryPlugin('/assets/js/owl.carousel.min.js');
      }

      this.ngZone.run(() => {
        this.initializeOwlCarousel();
        this.cdr.detectChanges();
      });
    } catch (err) {
      console.warn(
        'Failed to load Owl Carousel dependencies for Placement Highlights',
        err
      );
    }
  }

  private initializeOwlCarousel(): void {
    if (typeof $ === 'undefined' || !$.fn.owlCarousel) return;

    this.ngZone.run(() => {
      this.cdr.detectChanges();

      const carousel = $(this.el.nativeElement).find('.placementCarousel');

      if (carousel.length > 0) {
        carousel.owlCarousel({
          items: 4,
          margin: 20,
          loop: true,
          smartSpeed: 3500,
          nav: false,
          dots: false,
          autoplay: true,
          autoplayTimeout: 4000,
          autoplayHoverPause: true,
          mouseDrag: true,
          touchDrag: true,
          stagePadding: 20,
          responsive: {
            0: { items: 1, stagePadding: 30 },
            768: { items: 2, margin: 5, stagePadding: 30 },
            992: { items: 3, margin: 10, stagePadding: 60 },
            1199: { items: 4, margin: 10, stagePadding: 60 }
          }
        });
      }
    });
  }
}
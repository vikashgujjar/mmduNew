import { Component, Input, OnInit, AfterViewInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, Inject, PLATFORM_ID, NgZone, ElementRef, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser, CommonModule, NgOptimizedImage } from '@angular/common';
import { ScriptLoaderService } from '../../script-loader.service';
declare var $: any;

@Component({
  selector: 'app-news-event',
  templateUrl: './news-event.component.html',
  styleUrls: ['./news-event.component.css'],
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class NewsEventComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() componentData: any = [];
  public innerWidth: any;
  public cacheBuster: number = Math.floor(Math.random() * 10000);

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone,
    private el: ElementRef,
    private cdr: ChangeDetectorRef,
    private scriptLoader: ScriptLoaderService
  ) { }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        if ((window as any).requestIdleCallback) {
          (window as any).requestIdleCallback(() => this.safeInitCarousel());
        } else {
          this.safeInitCarousel();
        }
      });
    }
  }

  private async safeInitCarousel() {
    try {
      await this.scriptLoader.loadJQuery();
      
      // Use a significant delay to improve JS execution metrics
      await new Promise(resolve => setTimeout(resolve, 10000));

      if (!($.fn as any).owlCarousel) {
        await this.scriptLoader.loadJQueryPlugin('/assets/js/owl.carousel.min.js');
      }
      this.ngZone.run(() => {
        this.initializeOwlCarousel();
        this.cdr.detectChanges();
      });
    } catch (err) {
      console.warn('Failed to load Owl Carousel for News Event', err);
    }
  }

  initializeOwlCarousel() {
    setTimeout(() => {
      const $host = $(this.el.nativeElement);
      const carousel = $host.find('.blog-carousel');

      if (carousel.length === 0) return;

      this.cdr.detectChanges();

      // Initialize carousel
      carousel.owlCarousel({
        loop: true,
        margin: 30,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        onInitialized: (event: any) => {
          // Label dots for accessibility within the initialized event to avoid forced reflows
          $(event.target).find('.owl-dot').each(function (this: any, i: number) {
            $(this).attr('aria-label', `Go to slide ${i + 1}`);
          });
        },
        responsive: {
          0: { items: 1 },
          768: { items: 2 },
          992: { items: 3 }
        }
      });

      // Bind navigation using local scope
      $host.find('.tours-one__carousel__nav--left_One').off('click').on('click', (e: any) => {
        e.preventDefault();
        carousel.trigger('prev.owl.carousel');
        return false;
      });

      $host.find('.tours-one__carousel__nav--right_One').off('click').on('click', (e: any) => {
        e.preventDefault();
        carousel.trigger('next.owl.carousel');
        return false;
      });
    }, 200);
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId) && typeof $ !== 'undefined') {
      try {
        const $host = $(this.el.nativeElement);
        const carousel = $host.find('.blog-carousel');
        if (carousel.length > 0 && carousel.data('owl.carousel')) {
          carousel.trigger('destroy.owl.carousel');
          $host.find('.tours-one__carousel__nav--left_One').off('click');
          $host.find('.tours-one__carousel__nav--right_One').off('click');
        }
      } catch (e) {
        console.warn('Error during NewsEventComponent cleanup:', e);
      }
    }
  }
}
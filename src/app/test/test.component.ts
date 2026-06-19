import { Component, Input, OnInit, AfterViewInit, NgZone, Inject, PLATFORM_ID, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { ScriptLoaderService } from '../script-loader.service';

declare var $: any;

@Component({
  selector: 'app-test',
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.css'],
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TestComponent implements OnInit, AfterViewInit {
  @Input() public componentData: any = [];
  public cacheBuster: number = Math.floor(Math.random() * 10000);
  public innerWidth: any;

  constructor(
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object,
    private cdr: ChangeDetectorRef,
    private scriptLoader: ScriptLoaderService
  ) {
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        this.safeInitCarousel();
      });
    }
  }

  private async safeInitCarousel() {
    try {
      // Ensure jQuery is loaded
      await this.scriptLoader.loadJQuery();
      
      // Load Owl Carousel plugin if not present
      if (!($.fn as any).owlCarousel) {
        await this.scriptLoader.loadJQueryPlugin('/assets/js/owl.carousel.min.js');
      }

      this.ngZone.run(() => {
        this.initCarousel();
        this.cdr.detectChanges();
      });
    } catch (err) {
      console.warn('Failed to load Owl Carousel dependencies', err);
    }
  }


  private initCarousel(): void {
    this.cdr.detectChanges();
    const carousel = $('.One_tours-one__carousel');
    if (carousel.length > 0 && ($.fn as any).owlCarousel) {
      carousel.owlCarousel({
        loop: true,
        margin: 20,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        smartSpeed: 1000,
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
          1024: { items: 2 }
        }
      });

      // Custom navigation
      $('.One_tours-one__carousel__nav--left').on('click', () => {
        carousel.trigger('prev.owl.carousel');
      });
      $('.One_tours-one__carousel__nav--right').on('click', () => {
        carousel.trigger('next.owl.carousel');
      });
    }
  }
}
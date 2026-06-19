import { Component, Input, OnInit, AfterViewInit, NgZone, Inject, PLATFORM_ID, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule, isPlatformBrowser, NgOptimizedImage } from '@angular/common';

declare var $: any;

import { ScriptLoaderService } from '../../script-loader.service';

@Component({
  selector: 'app-testimonial',
  templateUrl: './testimonial.component.html',
  styleUrls: ['./testimonial.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule, NgOptimizedImage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

export class TestimonialComponent implements OnInit, AfterViewInit {
  @Input() componentData: any = [];
  public cacheBuster: number = Math.floor(Math.random() * 10000);
  public isOwlLoaded = false;
  pageUrl: any;

  constructor(
    private router: Router,
    private ngZone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object,
    private scriptLoader: ScriptLoaderService,
    private cdr: ChangeDetectorRef
  ) {
    this.pageUrl = this.router.url;
  }

  ngOnInit(): void { }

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
      
      
      const tasks = [];
      if (!($.fn as any).owlCarousel) {
        tasks.push(this.scriptLoader.loadJQueryPlugin('/assets/js/owl.carousel.min.js'));
      }
      if (!(window as any).bootstrap) {
        tasks.push(this.scriptLoader.loadBootstrap());
      }
      
      if (tasks.length > 0) {
        await Promise.all(tasks);
      }

      this.ngZone.run(() => {
        this.isOwlLoaded = true;
        this.cdr.detectChanges();
        this.initCarousels();
      });
    } catch (err) {
      console.warn('Failed to load Testimonial dependencies', err);
    }
  }


  private initCarousels(): void {
    // 1. Initialize Bootstrap Carousel (for internal pages)
    const bsCarousel = $('#testimonial4');
    if (bsCarousel.length > 0 && ($.fn as any).carousel) {
      bsCarousel.carousel({
        interval: 5000,
        pause: 'hover'
      });
    }

    // 2. Initialize Owl Carousel (for home page)
    const owlCarousel = $('.reviews-one__carousel');
    if (owlCarousel.length > 0 && ($.fn as any).owlCarousel) {
      owlCarousel.owlCarousel({
        loop: true,
        margin: 30,
        nav: false,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        smartSpeed: 1000,
        onInitialized: (event: any) => {
          // Label dots for accessibility within the initialized event to avoid forced reflows
          $(event.target).find('.owl-dot').each(function (this: any, i: number) {
            $(this).attr('aria-label', `Go to slide ${i + 1}`);
          });
        },
        responsive: {
          0: { items: 1 },
          768: { items: 2 },
          1024: { items: 3 }
        }
      });
    }
  }
}

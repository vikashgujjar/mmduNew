import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, Input, Inject, PLATFORM_ID, CUSTOM_ELEMENTS_SCHEMA, NgZone, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import { ScriptLoaderService } from '../script-loader.service';
declare var $: any;

@Component({
  selector: 'app-new-home',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [NgOptimizedImage],
  templateUrl: './new-home.component.html',
  styleUrl: './new-home.component.css',
})
export class NewHomeComponent implements AfterViewInit, OnDestroy {

  @Input() componentData: any = [];
  public cacheBuster: number = Math.floor(Math.random() * 10000);

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone,
    private el: ElementRef,
    private cdr: ChangeDetectorRef,
    private scriptLoader: ScriptLoaderService
  ) { }


  @ViewChild('slickCarousel', { static: false }) slickCarousel!: ElementRef;

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        this.safeInitCarousels();
      });
    }
  }

  private async safeInitCarousels() {
    try {
      await this.scriptLoader.loadJQuery();
      
      const tasks = [];
      if (!($.fn as any).slick) {
        tasks.push(this.scriptLoader.loadJQueryPlugin('/assets/js/slick.min.js'));
      }
      if (!($.fn as any).owlCarousel) {
        tasks.push(this.scriptLoader.loadJQueryPlugin('/assets/js/owl.carousel.min.js'));
      }

      if (tasks.length > 0) {
        await Promise.all(tasks);
      }

      this.ngZone.run(() => {
        this.initializeCarousels();
        this.cdr.detectChanges();
      });
    } catch (err) {
      console.warn('Failed to load Carousel dependencies for NewHome', err);
    }
  }


  private initializeCarousels(): void {
    if (typeof $ === 'undefined') return;

    // Use requestIdleCallback to wait for the browser to be truly ready
    const scheduler = (window as any).requestIdleCallback || ((cb: any) => setTimeout(cb, 100));

    scheduler(() => {
      // 1. Initialize Slick Carousel (Highest Priority)
      this.initializeSlickCarousel();

      // 2. Initialize Owl Carousels one by one with a small yield
      this.staggeredOwlInit();
    });
  }

  private async staggeredOwlInit() {
    const $carousels = $(this.el.nativeElement).find('.solinom-owl__carousel');
    
    for (let i = 0; i < $carousels.length; i++) {
      const element = $carousels[i];
      // Wait for a frame between each carousel to avoid layout thrashing
      await new Promise(resolve => setTimeout(resolve, 150));
      this.initSingleOwl($(element));
    }
  }

  private initSingleOwl($owl: any): void {
    try {
      if ($owl.hasClass('owl-loaded')) {
        $owl.trigger('destroy.owl.carousel');
      }

      let options = $owl.data('owl-options');
      if (!options) {
        if ($owl.hasClass('tours-one__carousel')) options = this.getToursCarouselOptions();
        else if ($owl.hasClass('One_tours-one__carousel')) options = this.getCoursesCarouselOptions();
        else if ($owl.hasClass('reviews-one__carousel')) options = this.getReviewsCarouselOptions();
        else if ($owl.hasClass('placementCarousel')) options = this.getPlacementsOption();
        else options = this.getDefaultOwlOptions();
      }

      $owl.owlCarousel(options);
      
      // Batch attribute updates
      requestAnimationFrame(() => {
        $owl.find('.owl-dot').each(function (this: any, i: number) {
          $(this).attr('aria-label', `Go to slide ${i + 1}`);
        });
        this.setupCustomNavigation($owl);
      });
    } catch (error) {
      console.error('Error initializing owl carousel:', error);
    }
  }

  private initializeSlickCarousel(): void {
    if (!$.fn.slick || !this.slickCarousel?.nativeElement) return;

    const $carousel = $(this.slickCarousel.nativeElement);

    try {
      if ($carousel.hasClass('slick-initialized')) {
        $carousel.slick('unslick');
      }

      // Use requestAnimationFrame for the final DOM write
      requestAnimationFrame(() => {
        $carousel.slick({
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: true,
          autoplaySpeed: 3000,
          speed: 1000,
          infinite: true,
          arrows: false,
          dots: false,
          fade: true,
          cssEase: 'linear',
          lazyLoad: 'ondemand',
          waitForAnimate: false,
        });

        setTimeout(() => {
          if ($carousel.hasClass('slick-initialized')) {
            $carousel.slick('slickPlay');
          }
        }, 300);
      });
    } catch (error) {
      console.error('Error initializing slick carousel:', error);
    }
  }

  private getPlacementsOption() {
    return {
      items: 1,
      margin: 0,
      loop: true,
      smartSpeed: 3500,
      nav: false,
      dots: false,
      autoplay: true,
      autoplayTimeout: 4000,
      autoplayHoverPause: true,
      mouseDrag: true,
      touchDrag: true,
      stagePadding: 30,
      responsive: {
        0: { items: 1, stagePadding: 30 },
        768: { items: 1, margin: 0, stagePadding: 50 },
        992: { items: 1, margin: 0, stagePadding: 50 },
        1199: { items: 1, margin: 0, stagePadding: 50 }
      }
    };
  }

  private getDefaultOwlOptions() {
    return {
      items: 1,
      margin: 0,
      loop: true,
      smartSpeed: 700,
      nav: false,
      dots: false,
      autoplay: true,
      autoplayTimeout: 3000,
      autoplayHoverPause: false,
      mouseDrag: true,
      touchDrag: true,
      responsive: {
        0: { items: 1 },
        768: { items: 2, margin: 30 },
        992: { items: 3, margin: 30 },
        1199: { items: 3, margin: 30 }
      }
    };
  }

  private getToursCarouselOptions() {
    return {
      items: 3,
      margin: 30,
      loop: true,
      smartSpeed: 700,
      nav: false,
      dots: false,
      autoplay: true,
      autoplayTimeout: 4000,
      autoplayHoverPause: false,
      mouseDrag: true,
      touchDrag: true,
      responsive: {
        0: { items: 1, margin: 0 },
        768: { items: 2, margin: 30 },
        992: { items: 3, margin: 30 },
        1199: { items: 3, margin: 30 }
      }
    };
  }

  private getCoursesCarouselOptions() {
    return {
      items: 2,
      margin: 30,
      loop: true,
      smartSpeed: 700,
      nav: false,
      dots: false,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: false,
      mouseDrag: true,
      touchDrag: true,
      responsive: {
        0: { items: 1, margin: 0 },
        768: { items: 1, margin: 30 },
        992: { items: 2, margin: 30 },
        1199: { items: 2, margin: 30 }
      }
    };
  }

  private getReviewsCarouselOptions() {
    return {
      items: 3,
      margin: 30,
      loop: true,
      smartSpeed: 700,
      nav: false,
      dots: false,
      autoplay: true,
      autoplayTimeout: 6000,
      autoplayHoverPause: false,
      mouseDrag: true,
      touchDrag: true,
      responsive: {
        0: { items: 1, margin: 0 },
        768: { items: 2, margin: 30 },
        992: { items: 2, margin: 30 },
        1199: { items: 3, margin: 30 }
      }
    };
  }

  private setupCustomNavigation($owl: any): void {
    const navPrev = $owl.data('owl-nav-prev');
    const navNext = $owl.data('owl-nav-next');

    if (navPrev && navNext) {
      $(navPrev).off('click').on('click', (e: any) => {
        e.preventDefault();
        $owl.trigger('prev.owl.carousel');
      });

      $(navNext).off('click').on('click', (e: any) => {
        e.preventDefault();
        $owl.trigger('next.owl.carousel');
      });
    }
  }

  ngOnDestroy(): void {
    // Only run cleanup in the browser
    if (isPlatformBrowser(this.platformId) && typeof $ !== 'undefined') {
      try {
        // Destroy Slick carousel
        if (this.slickCarousel?.nativeElement && $.fn && $.fn.slick) {
          const $carousel = $(this.slickCarousel.nativeElement);
          if ($carousel.hasClass('slick-initialized')) {
            $carousel.slick('unslick');
          }
        }

        // Destroy Owl carousels within this component
        if ($.fn && $.fn.owlCarousel) {
          $(this.el.nativeElement).find('.solinom-owl__carousel').each((index: any, element: any) => {
            const $owl = $(element);
            if ($owl.hasClass('owl-loaded')) {
              $owl.trigger('destroy.owl.carousel');
            }
          });
        }
      } catch (error) {
        console.error('Error destroying carousels:', error);
      }
    }
  }

  // Method to manually reinitialize carousels if needed
  public reinitializeCarousels(): void {
    this.ngOnDestroy();
    setTimeout(() => {
      this.initializeCarousels();
    }, 500);
  }
}
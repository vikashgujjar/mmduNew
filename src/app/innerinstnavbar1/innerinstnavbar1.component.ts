import {
  Component,
  Input,
  OnInit,
  OnDestroy,
  Inject,
  PLATFORM_ID,
  NgZone,
  ChangeDetectorRef,
  ElementRef
} from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { ScriptLoaderService } from '../script-loader.service';

declare var $: any;

@Component({
  selector: 'app-innerinstnavbar1',
  templateUrl: './innerinstnavbar1.component.html',
  styleUrls: ['./innerinstnavbar1.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class Innerinstnavbar1Component implements OnInit, OnDestroy {
  @Input() componentData: any = [];
  public isCarouselLoaded = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone,
    private scriptLoader: ScriptLoaderService,
    private cdr: ChangeDetectorRef,
    private hostElement: ElementRef
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initNavbarLogic();
    }
  }

  private onWindowScroll = () => {
    const scroll = window.scrollY || document.documentElement.scrollTop;
    const navbar = document.querySelector(".InnerNavOuter");
    if (navbar) {
      if (scroll >= 500) {
        navbar.classList.add("darkHeader");
      } else {
        navbar.classList.remove("darkHeader");
      }
    }
  };

  private initNavbarLogic(): void {
    // Scroll logic using native window listener to prevent ReferenceError: $ is not defined
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onWindowScroll, { passive: true });

      // Load Owl Carousel library and initialize
      setTimeout(async () => {
        try {
          // Actively load jQuery and stylesheet first
          const tasks: Promise<any>[] = [
            this.scriptLoader.loadJQuery(),
            this.scriptLoader.loadStyle('https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css')
          ];
          await Promise.all(tasks);

          if (typeof $ === 'undefined') return;

          // Load Owl library if not present
          if (!($.fn as any)?.owlCarousel) {
            await this.scriptLoader.loadJQueryPlugin('/assets/js/owl.carousel.min.js');
          }

          this.ngZone.run(() => {
            this.isCarouselLoaded = true;
            this.cdr.detectChanges();

            // Initialize Owl Carousel
            setTimeout(() => {
              if ($.fn && $.fn.owlCarousel) {
                const owl = $(this.hostElement.nativeElement).find('.owl-carousel');
                if (owl.length > 0) {
                  owl.owlCarousel({
                    items: 3,
                    loop: false,
                    margin: 10,
                    autoplay: false,
                    dots: false,
                    nav: false,
                    responsive: {
                      0: { items: 3 },
                      600: { items: 4 },
                      1000: { items: 8 }
                    }
                  });
                }
              }
            }, 50);
          });
        } catch (err) {
          console.warn('Failed to load Owl Carousel in Innerinstnavbar1Component', err);
        }
      }, 100); // 100ms fast delay for instant user experience
    });
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.onWindowScroll);
      if (typeof $ !== 'undefined' && $.fn && $.fn.owlCarousel) {
        const owl = $(this.hostElement.nativeElement).find('.owl-carousel');
        if (owl.length > 0 && owl.data('owl.carousel')) {
          owl.trigger('destroy.owl.carousel');
        }
      }
    }
  }
}

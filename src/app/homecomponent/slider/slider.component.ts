import {
  Component,
  ElementRef,
  Input,
  OnInit,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  PLATFORM_ID,
  Inject,
  NgZone,
  ChangeDetectionStrategy,
  ChangeDetectorRef
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
declare var $: any;

import { CommonModule, NgOptimizedImage } from '@angular/common';
import { SlickCarouselModule } from 'ngx-slick-carousel';

import { ScriptLoaderService } from '../../script-loader.service';

@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styleUrls: ['./slider.component.css'],
  standalone: true,
  imports: [CommonModule, SlickCarouselModule, NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.Default
})
export class SliderComponent implements OnInit {
  @Input() public componentData: any;

  public innerWidth: any;
  public cacheBuster: number = Math.floor(Math.random() * 10000);
  public isSlickLoaded = false;
  pageUrl: any;

  slideConfig = {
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
    adaptiveHeight: false,
    pauseOnHover: false,
    pauseOnFocus: false,
    waitForAnimate: false,
  };

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone,
    private scriptLoader: ScriptLoaderService,
    private cdr: ChangeDetectorRef
  ) {
    this.pageUrl = this.router.url;
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        // Use requestIdleCallback to avoid blocking initial paint
        const runInit = () => {
          setTimeout(async () => {
            try {
              // Load Slick library only if not already present
              if (typeof $ === 'undefined' || !($.fn as any)?.slick) {
                await this.scriptLoader.loadJQueryPlugin('/assets/js/slick.min.js');
              }

              this.ngZone.run(() => {
                this.isSlickLoaded = true;
                this.cdr.detectChanges();
              });

            } catch (err) {
              console.warn('Failed to load Slick Carousel', err);
            }
          }, 0);
        };

        if ((window as any).requestIdleCallback) {
          (window as any).requestIdleCallback(runInit);
        } else {
          runInit();
        }
      });
    }
  }

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (!img) return;
    // fallback to site logo if the banner fails to load
    img.src = 'assets/image/logo.webp';
    img.classList.add('img-placeholder');
  }
}

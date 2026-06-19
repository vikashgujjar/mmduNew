import {
  Component,
  Input,
  OnInit,
  CUSTOM_ELEMENTS_SCHEMA,
  ChangeDetectionStrategy,
  PLATFORM_ID,
  Inject,
  NgZone,
  ChangeDetectorRef,
  AfterViewInit
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

import { CommonModule, NgOptimizedImage } from '@angular/common';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { ScriptLoaderService } from '../script-loader.service';

declare var $: any;

@Component({
  selector: 'app-facilitiesdepartmental',
  templateUrl: './facilitiesdepartmental.component.html',
  styleUrls: ['./facilitiesdepartmental.component.css'],
  standalone: true,
  imports: [CommonModule, SlickCarouselModule, NgOptimizedImage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class FacilitiesdepartmentalComponent implements OnInit, AfterViewInit {
  @Input() componentData: any = [];
  public cacheBuster: number = Math.floor(Math.random() * 10000);
  public isSlickLoaded = false;
  pageUrl: any;

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone,
    private scriptLoader: ScriptLoaderService,
    private cdr: ChangeDetectorRef
  ) {
    this.pageUrl = this.router.url;
  }

  slideConfig = {
    "slidesToShow": 3,
    "slidesToScroll": 3,
    "autoplay": true,
    "infinite": true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        setTimeout(() => {
          this.initializeSlick();
        }, 1500);
      });
    }
  }

  private async initializeSlick() {
    try {
      if (typeof $ === 'undefined' || !($.fn as any)?.slick) {
        await this.scriptLoader.loadJQueryPlugin('/assets/js/slick.min.js');
      }

      this.ngZone.run(() => {
        this.isSlickLoaded = true;
        this.cdr.detectChanges();
        setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
      });
    } catch (err) {
      console.warn('Failed to load Slick Carousel', err);
    }
  }
}

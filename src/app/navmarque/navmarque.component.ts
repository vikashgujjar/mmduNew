import { Component, Input, OnInit, CUSTOM_ELEMENTS_SCHEMA, NgZone, Inject, PLATFORM_ID, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

declare var $: any;

@Component({
  selector: 'app-navmarque',
  templateUrl: './navmarque.component.html',
  styleUrls: ['./navmarque.component.css'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavmarqueComponent implements OnInit, OnDestroy {
  @Input() public componentData: any = [];
  public cacheBuster: number = Math.floor(Math.random() * 10000);
  private scrollListener: any;

  constructor(
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Run marquee jQuery outside Angular
      this.ngZone.runOutsideAngular(() => {
        const marquees = document.querySelectorAll('marquee');
        marquees.forEach((m: any) => {
          m.addEventListener('mouseover', () => m.setAttribute('scrollamount', '0'));
          m.addEventListener('mouseout', () => m.setAttribute('scrollamount', '5'));
        });

        // Use a passive scroll listener outside Angular
        this.scrollListener = () => this.onWindowScroll();
        window.addEventListener('scroll', this.scrollListener, { passive: true });
      });
    }
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId) && this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }

  private onWindowScroll() {
    const element = document.querySelector('.stickyAnouncementBar');
    if (element) {
      const isHidden = element.classList.contains('d-none');
      if (window.scrollY > 100 && isHidden) {
        this.ngZone.run(() => {
          element.classList.remove('d-none');
          this.cdr.markForCheck();
        });
      } else if (window.scrollY <= 100 && !isHidden) {
        this.ngZone.run(() => {
          element.classList.add('d-none');
          this.cdr.markForCheck();
        });
      }
    }
  }
}

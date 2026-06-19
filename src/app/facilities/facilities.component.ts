import { Component, Input, OnInit, CUSTOM_ELEMENTS_SCHEMA, NgZone, ChangeDetectorRef, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-facilities',
  templateUrl: './facilities.component.html',
  styleUrls: ['./facilities.component.css'],
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class FacilitiesComponent implements OnInit, OnDestroy {
  @Input() componentData: any = [];
  public cacheBuster: number = Math.floor(Math.random() * 10000);
  displayedRecords: any[] = [];
  private shuffleInterval: any;

  constructor(
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {
    this.getRandomRecords();

    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        this.shuffleInterval = setInterval(() => {
          this.getRandomRecords();
          // Explicitly trigger change detection since we are running outside the zone
          this.cdr.detectChanges();
        }, 5000); // Increased interval to 5s for better performance
      });
    }
  }

  ngOnDestroy() {
    if (this.shuffleInterval) {
      clearInterval(this.shuffleInterval);
    }
  }

  getRandomRecords() {
    if (!this.componentData?.component_sub?.[0]?.component_level1) return;

    const allRecords = this.componentData.component_sub[0].component_level1;
    if (allRecords.length === 0) return;
    const shuffled = [...allRecords].sort(() => 0.5 - Math.random());
    this.displayedRecords = shuffled.slice(0, 4);
  }
}

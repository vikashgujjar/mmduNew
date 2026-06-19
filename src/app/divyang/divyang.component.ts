import { Component, OnInit, HostListener, Inject, PLATFORM_ID, Renderer2 } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-divyang',
  templateUrl: './divyang.component.html',
  styleUrls: ['./divyang.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class DivyangComponent implements OnInit {
  private fontSizeMultiplier = 1;
  private isGrayscale = false;
  private isHighContrast = false;
  public isActive = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private renderer: Renderer2
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Load third-party accessibility script after a short delay to yield to main thread
      setTimeout(() => {
        const s = this.renderer.createElement("script");
        s.type = "text/javascript";
        s.async = true;
        s.src = "https://www.mmumullana.org/wp-content/plugins/pojo-accessibility/assets/js/app.min.js?ver=1.0.0";
        this.renderer.appendChild(document.body, s);
      }, 3000);
    }
  }

  toggleToolbar(): void {
    this.isActive = !this.isActive;
  }

  increaseFontSize(): void {
    if (this.fontSizeMultiplier < 1.5) {
      this.fontSizeMultiplier += 0.1;
      this.updateRootFontSize();
    }
  }

  decreaseFontSize(): void {
    if (this.fontSizeMultiplier > 0.8) {
      this.fontSizeMultiplier -= 0.1;
      this.updateRootFontSize();
    }
  }

  resetFontSize(): void {
    this.fontSizeMultiplier = 1;
    this.updateRootFontSize();
  }

  toggleGrayscale(): void {
    this.isGrayscale = !this.isGrayscale;
    if (this.isGrayscale) {
      this.renderer.addClass(document.body, 'a11y-grayscale');
    } else {
      this.renderer.removeClass(document.body, 'a11y-grayscale');
    }
  }

  toggleContrast(): void {
    this.isHighContrast = !this.isHighContrast;
    if (this.isHighContrast) {
      this.renderer.addClass(document.body, 'a11y-high-contrast');
    } else {
      this.renderer.removeClass(document.body, 'a11y-high-contrast');
    }
  }

  private updateRootFontSize(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.style.setProperty('--a11y-font-scale', this.fontSizeMultiplier.toString());
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      const scroll = window.scrollY || document.documentElement.scrollTop;
      const toggle = document.querySelector(".pojo-a11y-toolbar-toggle");
      if (toggle) {
        if (scroll >= 800) {
          this.renderer.addClass(toggle, 'active');
        } else {
          this.renderer.removeClass(toggle, 'active');
        }
      }
    }
  }
}


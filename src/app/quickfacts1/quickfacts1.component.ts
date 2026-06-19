import { Component, Input, OnInit, NgZone, inject } from '@angular/core';

@Component({
  selector: 'app-quickfacts1',
  templateUrl: './quickfacts1.component.html',
  styleUrls: ['./quickfacts1.component.css'],
  standalone: false
})
export class Quickfacts1Component implements OnInit {
  @Input() componentData: any = [];
  private ngZone = inject(NgZone);

  constructor() { }

  ngOnInit(): void {
    if (typeof window !== 'undefined' && typeof IntersectionObserver !== 'undefined') {
      this.ngZone.runOutsideAngular(() => {
        const counters = document.querySelectorAll('.countQuic');
        
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              this.animateCounter(entry.target as HTMLElement);
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1 });

        counters.forEach(el => observer.observe(el));
      });
    }
  }

  private animateCounter(el: HTMLElement) {
    const textValue = el.innerText.trim().replace(/,/g, '');
    const target = parseInt(textValue, 10);
    if (isNaN(target)) return;

    let startTimestamp: number | null = null;
    const duration = 2000;
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = Math.floor(progress * target);
      el.innerText = current.toLocaleString('en-US');
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }
}

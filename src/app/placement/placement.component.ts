import { Component, Input, OnInit, NgZone, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-placement',
  templateUrl: './placement.component.html',
  styleUrls: ['./placement.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class PLACEMENTComponent implements OnInit {
  @Input() componentData: any = [];
  private ngZone = inject(NgZone);

  constructor() { }

  ngOnInit(): void {
    if (typeof window !== 'undefined' && typeof IntersectionObserver !== 'undefined') {
      this.ngZone.runOutsideAngular(() => {
        const counters = document.querySelectorAll('.counterPlace');
        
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
      el.innerText = Math.floor(progress * target).toLocaleString();
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }
}

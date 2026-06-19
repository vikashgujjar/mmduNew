import { Component, Input, OnInit, NgZone, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-milestones',
  templateUrl: './milestones.component.html',
  styleUrls: ['./milestones.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class MilestonesComponent implements OnInit {
  @Input() componentData: any = [];
  pageUrl: any;
  private ngZone = inject(NgZone);

  constructor(private router: Router) {
    this.pageUrl = this.router.url;
  }

  ngOnInit(): void {
    if (typeof window !== 'undefined' && typeof IntersectionObserver !== 'undefined') {
      this.ngZone.runOutsideAngular(() => {
        const counters = document.querySelectorAll('.count');
        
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
      el.innerText = current.toLocaleString();
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }
}

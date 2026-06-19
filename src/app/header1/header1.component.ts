import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
declare var $: any;

import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-header1',
  templateUrl: './header1.component.html',
  styleUrls: ['./header1.component.css'],
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Header1Component implements OnInit {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const l1Elements = document.querySelectorAll('.L1');
      const demoElements = document.querySelectorAll('.demo');

      l1Elements.forEach(el => {
        el.addEventListener('mouseenter', (event: any) => {
          demoElements.forEach((d: any) => d.style.display = 'none');
          const id = event.target.id.split('_');
          const l2Element = document.getElementById('L2_' + id[1]);
          if (l2Element) {
            l2Element.style.display = 'block';
          }
        });
      });

      const cvElements = document.querySelectorAll('.cv');
      cvElements.forEach(el => {
        el.addEventListener('click', (event: any) => {
          event.target.classList.toggle('fa-minus');
        });
      });
      document.addEventListener('click', function (e: any) {
        // Hamburger menu
        if (e.target.classList.contains('hamburger-toggle')) {
          e.target.children[0].classList.toggle('active');
        }
      })
    }
  }

}

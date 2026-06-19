import { Component, Input, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stickysocialbar',
  templateUrl: './stickysocialbar.component.html',
  styleUrls: ['./stickysocialbar.component.css'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class StickysocialbarComponent implements OnInit {
  @Input() public componentData: any = [];
  constructor() { }

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      let ticking = false;
      $(window).scroll(() => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scroll: any = $(window).scrollTop();
            const socialBar = $(".ct-socials");

            if (scroll >= 800) {
              if (!socialBar.hasClass("active")) {
                socialBar.addClass("active");
              }
            } else {
              if (socialBar.hasClass("active")) {
                socialBar.removeClass("active");
              }
            }
            ticking = false;
          });
          ticking = true;
        }
      });
    }
  }

}

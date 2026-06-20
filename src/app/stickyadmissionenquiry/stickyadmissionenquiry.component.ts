import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ScriptLoaderService } from '../script-loader.service';

declare var $: any;

@Component({
  selector: 'app-stickyadmissionenquiry',
  templateUrl: './stickyadmissionenquiry.component.html',
  styleUrls: ['./stickyadmissionenquiry.component.css'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class StickyadmissionenquiryComponent implements OnInit {

  constructor(
    private scriptLoader: ScriptLoaderService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Load NPF on first scroll — button only appears at 800px so this gives
      // the script plenty of time to load before the user can click it.
      const loadNpf = () => this.scriptLoader.loadNPFWidgetScript();
      window.addEventListener('scroll', loadNpf, { passive: true, once: true });

      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scroll = window.scrollY;
            const enquiryBtn = document.querySelector(".btn-npf-enquiry");

            if (enquiryBtn) {
              if (scroll >= 800) {
                enquiryBtn.classList.add("active");
              } else {
                enquiryBtn.classList.remove("active");
              }
            }
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }
  }
}

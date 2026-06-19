import { Component, ViewEncapsulation, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ScriptLoaderService } from './script-loader.service';

const PHOTON_RE = /https?:\/\/i\d\.wp\.com\/([^?#\s]+)/g;

function stripPhotonSrc(src: string): string {
  return src.replace(PHOTON_RE, (_, path) => 'https://' + path);
}

function fixImg(img: HTMLImageElement): void {
  if (img.src && /i\d\.wp\.com/.test(img.src)) {
    img.src    = stripPhotonSrc(img.src);
    img.srcset = '';
  }
  if (img.srcset && /i\d\.wp\.com/.test(img.srcset)) {
    img.srcset = stripPhotonSrc(img.srcset);
  }
}

function scanAndFix(root: Element | Document): void {
  (root as Element).querySelectorAll?.('img').forEach(fixImg);
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class AppComponent implements OnInit {
  title = 'mmdu';

  constructor(
    private scriptLoader: ScriptLoaderService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.scriptLoader.initThirdPartyTrackers();

    if (isPlatformBrowser(this.platformId)) {

      // 1. Fix any images already in the DOM (SSR-rendered, hardcoded templates)
      scanAndFix(document);

      // 2. Unregister any old service worker and delete its caches.
      this.unregisterServiceWorkerAndClearCaches().catch(err => console.warn('Service worker cleanup failed', err));

      // 3. Watch for new images added dynamically (Angular component renders, lazy content)
      const observer = new MutationObserver((mutations) => {
        for (const mut of mutations) {
          for (const node of Array.from(mut.addedNodes)) {
            if (node.nodeType !== Node.ELEMENT_NODE) continue;
            const el = node as Element;
            if ((el as HTMLImageElement).tagName === 'IMG') fixImg(el as HTMLImageElement);
            scanAndFix(el);
          }
          // Also catch attribute changes (Angular binding updates src after initial render)
          if (mut.type === 'attributes' && (mut.target as HTMLImageElement).tagName === 'IMG') {
            fixImg(mut.target as HTMLImageElement);
          }
        }
      });

      observer.observe(document.body, {
        childList : true,
        subtree   : true,
        attributes: true,
        attributeFilter: ['src', 'srcset']
      });
    }
  }

  private async unregisterServiceWorkerAndClearCaches(): Promise<void> {
    try {
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map(reg => reg.unregister()));
      }

      if ('caches' in window) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map(name => caches.delete(name)));
      }
    } catch (err) {
      console.warn('Failed to clear browser service worker caches', err);
    }
  }
}

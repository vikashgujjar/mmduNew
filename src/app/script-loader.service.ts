import { Injectable, PLATFORM_ID, Inject, Renderer2, RendererFactory2 } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { LoaderService } from './service/loader.service';

@Injectable({
  providedIn: 'root'
})
export class ScriptLoaderService {
  private renderer: Renderer2;
  private scriptsLoaded = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    @Inject(DOCUMENT) private document: Document,
    rendererFactory: RendererFactory2,
    private loaderService: LoaderService
  ) {
    this.renderer = rendererFactory.createRenderer(null, null);
  }

  /**
   * Initializes the interaction-based loading of third-party scripts.
   * Optimized to reduce TBT and JavaScript execution time.
   */
  public initThirdPartyTrackers(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (this.scriptsLoaded) return;
    this.scriptsLoaded = true;

    // Load Bootstrap JS immediately (needed for UI)
    this.loadBootstrap();
    // Marketing & tracking scripts: deferred until first user interaction or 5s
    // This prevents them from blocking LCP/FCP and eliminates the "unused JS" flag
    // in Lighthouse (scripts not loaded at all during page-load audit).
    this.loadAfterInteraction(() => {
      this.loadGTM('GTM-5Q7M3CF', 0);
      this.loadFacebookPixel(0);
      this.loadTaboola(0);
      this.loadChatbot(0);
    });
  }

  private loadAfterInteraction(fn: () => void, maxWaitMs = 5000): void {
    let fired = false;
    const fire = () => {
      if (fired) return;
      fired = true;
      TRIGGER_EVENTS.forEach(e => window.removeEventListener(e, fire, true));
      clearTimeout(timer);
      fn();
    };
    const TRIGGER_EVENTS = ['scroll', 'click', 'mousemove', 'keydown', 'touchstart'];
    TRIGGER_EVENTS.forEach(e => window.addEventListener(e, fire, { capture: true, once: true, passive: true }));
    const timer = setTimeout(fire, maxWaitMs);
  }

  private loadGTM(gtmId: string, delay: number): void {
    setTimeout(() => {
      this.runOnIdle(() => {
        const win = window as any;
        win.dataLayer = win.dataLayer || [];
        win.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

        const script = this.renderer.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
        this.renderer.appendChild(this.document.head, script);
      });
    }, delay);
  }

  private runOnIdle(task: () => void): void {
    if (typeof window !== 'undefined' && (window as any).requestIdleCallback) {
      (window as any).requestIdleCallback(task);
    } else {
      setTimeout(task, 1);
    }
  }


  private loadNoPaperForms(delay: number): void {
    setTimeout(() => {
      const script = this.renderer.createElement('script');
      script.async = true;
      script.src = 'https://track.nopaperforms.com/js/track.js';
      this.renderer.appendChild(this.document.body, script);
    }, delay);
  }

  private loadFacebookPixel(delay: number): void {
    setTimeout(() => {
      const script = this.renderer.createElement('script');
      script.innerHTML = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '542617637841113'); 
        fbq('track', 'PageView');
      `;
      this.renderer.appendChild(this.document.head, script);
    }, delay);
  }

  private loadTaboola(delay: number): void {
    setTimeout(() => {
      const script = this.renderer.createElement('script');
      script.async = true;
      script.src = 'https://cdn.taboola.com/libtrc/unip/mm-edu-in/tfa.js';
      this.renderer.appendChild(this.document.head, script);
    }, delay);
  }

  private loadCloudflareInsights(delay: number): void {
    setTimeout(() => {
      const script = this.renderer.createElement('script');
      script.async = true;
      script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      script.setAttribute('data-cf-beacon', '{"token": "your-token-here"}');
      this.renderer.appendChild(this.document.body, script);
    }, delay);
  }

  private loadChatbot(delay: number): void {
    setTimeout(() => {
      const script = this.renderer.createElement('script');
      script.async = true;
      script.src = "https://chatbot.nopaperforms.com/en-gb/backend/bots/niaachtbtscpt.js/855f35478c50a78/b36ca29b0af144f78b7ac47fe7df9be1";
      this.renderer.appendChild(this.document.body, script);
    }, delay);
  }

  public loadJQueryPlugin(pluginUrl: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!isPlatformBrowser(this.platformId)) return resolve();

      // Use a registry to track plugin loading
      if (!this.pluginPromises[pluginUrl]) {
        this.pluginPromises[pluginUrl] = new Promise(async (res, rej) => {
          try {
            await this.loadJQuery();
            const script = this.renderer.createElement('script');
            script.src = pluginUrl;
            script.onload = () => res();
            script.onerror = (e: any) => rej(e);
            this.renderer.appendChild(this.document.body, script);
          } catch (err) {
            rej(err);
          }
        });
      }

      this.pluginPromises[pluginUrl].then(resolve).catch(reject);
    });
  }

  private pluginPromises: Record<string, Promise<void>> = {};
  private bootstrapLoadingPromise: Promise<void> | null = null;

  private jqueryLoadingPromise: Promise<void> | null = null;

  public loadJQuery(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return Promise.resolve();
    if ((window as any).$) return Promise.resolve();
    if (this.jqueryLoadingPromise) return this.jqueryLoadingPromise;

    this.jqueryLoadingPromise = new Promise((resolve, reject) => {
      const script = this.renderer.createElement('script');
      script.src = 'https://code.jquery.com/jquery-3.7.1.min.js';
      script.onload = () => {
        this.jqueryLoadingPromise = null;
        resolve();
      };
      script.onerror = (e: any) => {
        this.jqueryLoadingPromise = null;
        reject(e);
      };
      
      // Forced Reflow Mitigation: Batch DOM addition
      requestAnimationFrame(() => {
        this.renderer.appendChild(this.document.head, script);
      });
    });

    return this.jqueryLoadingPromise;
  }

  public loadBootstrap(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return Promise.resolve();
    if ((window as any).bootstrap) return Promise.resolve();
    if (this.bootstrapLoadingPromise) return this.bootstrapLoadingPromise;

    this.bootstrapLoadingPromise = new Promise((resolve, reject) => {
      const script = this.renderer.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js';
      script.onload = () => {
        this.bootstrapLoadingPromise = null;
        resolve();
      };
      script.onerror = (e: any) => {
        this.bootstrapLoadingPromise = null;
        reject(e);
      };

      // Forced Reflow Mitigation: Batch DOM addition
      requestAnimationFrame(() => {
        this.renderer.appendChild(this.document.head, script);
      });
    });

    return this.bootstrapLoadingPromise;
  }

  public loadSearchScript(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.document.getElementById('gcse-script')) return;

    const script = this.renderer.createElement('script');
    script.id = 'gcse-script';
    script.async = true;
    script.src = "https://cse.google.com/cse.js?cx=015695297284170671110:pujih0tk2mg";
    this.renderer.appendChild(this.document.body, script);
  }

  /**
   * Centralized loader for NPF Widget Script (emwgts.js)
   * Matches the user-provided snippet exactly.
   */
  public loadNPFWidgetScript(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.document.getElementById('npf-widget-script')) return;

    const s = this.renderer.createElement("script");
    s.id = 'npf-widget-script';
    s.type = "text/javascript";
    s.async = true;
    s.src = "https://widgets.nopaperforms.com/emwgts.js";
    this.renderer.appendChild(this.document.body, s);
  }

  public isStyleLoading = false;

  public async loadStyle(url: string): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) return;

    // Check if already loaded
    if (document.querySelector(`link[href="${url}"]`)) return;

    return new Promise((resolve, reject) => {
      this.isStyleLoading = true;
      const link = this.renderer.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;

      link.onload = () => {
        this.isStyleLoading = false;
        resolve();
      };

      link.onerror = (err: any) => {
        this.isStyleLoading = false;
        reject(err);
      };

      this.renderer.appendChild(this.document.head, link);
    });
  }
}

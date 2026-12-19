import { Inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';

/**
 * Manages the <link rel="canonical"> tag in <head>.
 * Uses Angular's DOCUMENT (not the global `document`) so the tag is written
 * during SSR / prerender too — main.server.ts stubs the global document.
 */
@Injectable({
  providedIn: 'root'
})
export class SeoService {
  static readonly SITE_ORIGIN = 'https://www.mmumullana.org';
  /** One URL style for every canonical; must match sitemap.xml and server redirects. */
  static readonly TRAILING_SLASH = false;

  constructor(@Inject(DOCUMENT) private doc: Document) { }

  /** Builds the canonical URL for a route from its path segments. */
  canonicalFor(segments: (string | null | undefined)[]): string {
    const path = segments
      .filter(s => s != null && s !== '')
      .map(s => encodeURIComponent(s as string))
      .join('/');
    return this.normalize(`${SeoService.SITE_ORIGIN}/${path}`);
  }

  /** Drops query/hash, forces the www https origin and applies the TRAILING_SLASH rule (the site root keeps its slash). */
  normalize(href: string): string {
    let url: URL;
    try {
      url = new URL(href.trim(), SeoService.SITE_ORIGIN);
    } catch {
      return href;
    }
    // CMS entries sometimes use the bare domain or http; canonicals must use one host.
    const isOwnHost = url.hostname === 'mmumullana.org' || url.hostname === 'www.mmumullana.org';
    const origin = isOwnHost ? SeoService.SITE_ORIGIN : url.origin;
    let path = url.pathname;
    while (path.endsWith('/')) path = path.slice(0, -1);
    if (!path) return origin + '/';
    return SeoService.TRAILING_SLASH ? `${origin}${path}/` : `${origin}${path}`;
  }

  setCanonical(href: string): void {
    if (!href) return;
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', this.normalize(href));
  }

  removeCanonical(): void {
    this.doc.head.querySelector('link[rel="canonical"]')?.remove();
  }
}

import { Inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';

/**
 * Manages the page's JSON-LD <script> in <head>.
 * Uses Angular's DOCUMENT (not the global `document`) so the schema is also
 * written during SSR / prerender, where crawlers read it.
 */
@Injectable({
  providedIn: 'root'
})
export class SchemaService {
  private scriptId = 'dynamic-schema';

  constructor(@Inject(DOCUMENT) private doc: Document) { }

  setSchema(schema: any) {
    this.removeSchema();
    const script = this.doc.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('id', this.scriptId);
    // Escape "<" so a "</script>" inside CMS text cannot break out of the tag.
    script.textContent = JSON.stringify(schema).replace(/</g, '\\u003c');
    this.doc.head.appendChild(script);
  }

  removeSchema() {
    this.doc.getElementById(this.scriptId)?.remove();
  }
}

import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class SchemaService {
  private scriptId = 'dynamic-schema';
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  setSchema(schema: any) {
    if (!isPlatformBrowser(this.platformId)) return;
    this.removeSchema();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = this.scriptId;
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  removeSchema() {
    if (!isPlatformBrowser(this.platformId)) return;
    const existingScript = document.getElementById(this.scriptId);
    if (existingScript) {
      existingScript.remove();
    }
  }
}

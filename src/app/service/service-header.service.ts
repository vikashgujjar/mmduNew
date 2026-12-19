import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformServer } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { finalize, retry, tap } from 'rxjs/operators';
import { LoaderService } from './loader.service';
@Injectable({ providedIn: 'root' })
export class ServiceHeaderService {

  constructor(
    private http: HttpClient,
    private loaderService: LoaderService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  getPageData(page: any, v1: any, v2: any, v3: any): Observable<any> {
    if (page == null) page = 'home';
    return this.fetchFromApi(page, v1, v2, v3);
  }

  private fetchFromApi(page: any, v1: any, v2: any, v3: any): Observable<any> {
    const body = {
      url1: page,
      url2: v1 != null ? v1 : '',
      webURL: 'mmumullana.org',
      'x-api-key': '1971c179-68gh-lm42-2gh5-15d25cf8'
    };
    this.loaderService.show();
    // On the server (SSR / prerender) a dropped request would publish an empty page,
    // so retry transient failures before giving up.
    const retries = isPlatformServer(this.platformId) ? 3 : 0;
    return this.http.post(environment.APIurl, body).pipe(
      retry({ count: retries, delay: 1500 }),
      tap((data: any) => this.normalizeUrls(data)),
      finalize(() => this.loaderService.hide())
    );
  }

  private normalizeUrls(data: any): void {
    if (!data) return;
    const imageExtRe = /\.(webp|jpg|jpeg|png|gif|avif)(\?.*)?$/i;
    const photonRe   = /i\d\.wp\.com/;
    const photonPath = /i\d\.wp\.com\/([^?]+)/;

    const walk = (obj: any) => {
      if (typeof obj !== 'object' || obj === null) return;
      for (const key in obj) {
        const val = obj[key];
        if (typeof val !== 'string' || !val) {
          if (typeof val === 'object') walk(val);
          continue;
        }
        const lower   = val.toLowerCase();
        const isImage = imageExtRe.test(val) || val.includes('uploads/');
        const skip    = lower.includes('.svg')  || lower.includes('.pdf')  ||
                        lower.includes('.docx') || lower.includes('.doc')  ||
                        lower.includes('.xls')  || lower.includes('.ppt')  ||
                        lower.includes('.zip')  ||
                        val.startsWith('data:') || val.startsWith('blob:') ||
                        val.startsWith('assets/');
        if (!isImage || skip) continue;

        let absUrl = val;

        // relative → absolute
        if (!val.startsWith('http') && !val.startsWith('//') && !val.startsWith('assets/')) {
          const cp = val.startsWith('/') ? val.slice(1) : val;
          absUrl = cp.includes('uploads/')
            ? 'https://web.mm-edu.in/' + cp
            : 'https://www.mmumullana.org/' + cp;
        }

        // unwrap Photon → serve from origin directly
        if (photonRe.test(absUrl)) {
          const m = absUrl.match(photonPath);
          if (m) absUrl = 'https://' + m[1];
        }

        obj[key] = absUrl;
      }
    };
    walk(data);
  }
}

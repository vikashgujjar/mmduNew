import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { SafePipe } from './safe.pipe';
import { LoadingComponent } from './loading/loading.component';
import { IMAGE_LOADER, ImageLoaderConfig } from '@angular/common';

@NgModule({
    declarations: [
        AppComponent
    ],
    // providers: [PieSeriesService],
    bootstrap: [AppComponent],

    imports: [
        BrowserModule,
        CommonModule,
        AppRoutingModule,
        NgbModule,
        FormsModule,
        SafePipe,
        LoadingComponent,
        ServiceWorkerModule.register('ngsw-worker.js', {
            enabled: environment.production,
            registrationStrategy: 'registerWhenStable:30000'
        }),
    ],
    providers: [
        provideHttpClient(withInterceptorsFromDi()),

        {
            provide: IMAGE_LOADER,
            useValue: (config: ImageLoaderConfig) => {
                let src = config.src || '';

                // Pass through: empty, local assets, SVGs, data URIs, blob URLs
                if (!src
                    || src.startsWith('assets/')
                    || src.startsWith('/assets/')
                    || src.toLowerCase().includes('.svg')
                    || src.startsWith('data:')
                    || src.startsWith('blob:')
                ) {
                    return src;
                }

                // 1. Unwrap existing Photon/Jetpack CDN URLs → recover clean source path
                //    e.g. https://i0.wp.com/www.mmumullana.org/img.jpg?w=300&ssl=1
                //         → https://www.mmumullana.org/img.jpg
                if (/i\d\.wp\.com/.test(src)) {
                    const photonMatch = src.match(/i\d\.wp\.com\/([^?]+)/);
                    if (photonMatch) {
                        src = 'https://' + photonMatch[1];
                    }
                }

                // Strip any existing query params
                src = src.split('?')[0];

                // 2. Build finalPath + detect HTTPS
                let finalPath = '';
                let isHttps = false;

                if (src.startsWith('https://')) {
                    isHttps = true;
                    finalPath = src.slice('https://'.length);
                } else if (src.startsWith('http://')) {
                    isHttps = false;
                    finalPath = src.slice('http://'.length);
                } else if (src.startsWith('//')) {
                    // Protocol-relative → treat as HTTPS, strip both leading slashes
                    isHttps = true;
                    finalPath = src.slice(2);
                } else {
                    // Relative path — infer domain from path content
                    const cleanPath = src.replace(/^\/+/, '');
                    if (cleanPath.includes('uploads/') || cleanPath.startsWith('web.mm-edu.in')) {
                        finalPath = `web.mm-edu.in/${cleanPath}`;
                    } else {
                        finalPath = `www.mmumullana.org/${cleanPath}`;
                    }
                    isHttps = true;
                }

                // Strip any remaining leading slashes from finalPath
                finalPath = finalPath.replace(/^\/+/, '');

                // Guard: return original if path is clearly invalid
                if (!finalPath || finalPath.length < 5) {
                    return config.src || '';
                }

                // 3. Width snapping — map explicit config.width to nearest standard breakpoint.
                //    Gives mobile a 640px image instead of full-size → up to 9x smaller file.
                //    Safe on SSR: width attr is always static, not layout-computed.
                const snappedWidth = !config.width ? '' :
                  config.width <= 320  ? '&w=320'  :
                  config.width <= 480  ? '&w=480'  :
                  config.width <= 640  ? '&w=640'  :
                  config.width <= 960  ? '&w=960'  :
                  config.width <= 1280 ? '&w=1280' :
                  config.width <= 1600 ? '&w=1600' : '&w=1920';

                // 4. Rotate Photon CDN shards (i0/i1/i2) by path hash.
                //    Same image → same shard (CDN cache hit);
                //    different images spread across 3 connection slots.
                const sslParam = isHttps ? '&ssl=1' : '';
                const shardIdx = (finalPath.charCodeAt(0) + finalPath.charCodeAt(finalPath.length - 1)) % 3;
                const photonHost = `i${shardIdx}.wp.com`;

                return `https://${photonHost}/${finalPath}?quality=100&strip=all${sslParam}${snappedWidth}111`;
            }
        }




    ],

    schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
})
export class AppModule { }

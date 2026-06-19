import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { ServiceHeaderService } from './service-header.service';

@Injectable({
  providedIn: 'root'
})
export class PageDataResolver implements Resolve<any> {
  constructor(private service: ServiceHeaderService) {}

  resolve(route: ActivatedRouteSnapshot): Observable<any> {
    const page = route.paramMap.get('page');
    const v1 = route.paramMap.get('v1');
    const v2 = route.paramMap.get('v2');
    const v3 = route.paramMap.get('v3');
    
    return this.service.getPageData(page, v1, v2, v3);
  }
}

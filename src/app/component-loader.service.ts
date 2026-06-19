import { Injectable } from '@angular/core';
import { Card1Component } from './homecomponent/card1/card1.component';
import { SliderComponent } from './homecomponent/slider/slider.component';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ComponentLoaderService {
  pageLoader: any;
  register_form(eventPage: any) {
    throw new Error('Method not implemented.');
  }

  constructor(private http: HttpClient) { }

  eventData(data: any) {
    return this.http.get('https://erp.mmumullana.org/Studentrequest/event_data/' + data).pipe(
      tap((res: any) => this.normalizeUrls(res))
    );
  }

  eventCategory(data: any) {
    return this.http.get('https://erp.mmumullana.org/Studentrequest/event_category/' + data).pipe(
      tap((res: any) => this.normalizeUrls(res))
    );
  }

  eventCategoryDetail(data: any) {
    return this.http.get('https://erp.mmumullana.org/Studentrequest/event_category_detail/' + data).pipe(
      tap((res: any) => this.normalizeUrls(res))
    );
  }

  get_register_form(v1: any) {
    return this.http.get('https://api.mm-edu.in/api/auth/registration-form/' + v1);
  }

  instituteDetail() {
    return this.http.get('https://erp.mmumullana.org/studentrequest/institute_detail').pipe(
      tap((res: any) => this.normalizeUrls(res))
    );
  }

  departmentDetail(departmentId: any) {
    return this.http.get('https://erp.mmumullana.org/studentrequest/department_detail/' + departmentId).pipe(
      tap((res: any) => this.normalizeUrls(res))
    );
  }

  eContentDescription(contentId: any) {
    return this.http.get('https://erp.mmumullana.org/studentrequest/e_content_description/' + contentId).pipe(
      tap((res: any) => this.normalizeUrls(res))
    );
  }

  private normalizeUrls(data: any): void {
    if (!data) return;
    const walk = (obj: any) => {
      if (typeof obj !== 'object' || obj === null) return;
      for (const key in obj) {
        const val = obj[key];
        if (typeof val === 'string') {
          const isImage = val.match(/\.(webp|jpg|jpeg|png|gif|svg|ico)(\?.*)?$/i) || val.includes('uploads/');
          const isRelative = !val.startsWith('http') && !val.startsWith('//') && !val.startsWith('assets/');
          if (isImage && isRelative) {
            const cleanPath = val.startsWith('/') ? val.substring(1) : val;
            obj[key] = cleanPath.includes('uploads/') ? 'https://web.mm-edu.in/' + cleanPath : 'https://www.mmumullana.org/' + cleanPath;
          }
        } else if (typeof val === 'object') {
          walk(val);
        }
      }
    };
    walk(data);
  }

  public static getComponent = {

    'comp1': Card1Component,
    'comp2': SliderComponent
  }
}

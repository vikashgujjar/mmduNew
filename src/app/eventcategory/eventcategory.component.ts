import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentLoaderService } from '../component-loader.service';

@Component({
  selector: 'app-eventcategory',
  templateUrl: './eventcategory.component.html',
  styleUrls: ['./eventcategory.component.css']
})
export class EventcategoryComponent implements OnInit {
  @Input() componentData: any = [];
  eventPage: any;
  eventData: any;
  event_category_detail: any;
  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    private http: HttpClient, 
    private EventService: ComponentLoaderService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {
    this.route.params.subscribe(params => {
      this.zone.run(() => {
        this.eventPage = params['v1'];
        this.cdr.detectChanges();
      });
    });
  }

  getEventDetails() {
    this.event_category_detail = null;
    this.cdr.detectChanges();
    
    if (this.eventPage != null) {
      this.EventService.eventData(this.eventPage).subscribe((res: any) => {
        this.zone.run(() => {
          console.log(res);
          this.event_category_detail = res.event_category_detail;
          if (this.event_category_detail != null) {
            this.eventData = res.event_category_detail;
          }
          this.cdr.detectChanges();
        });
      });
    }
  }

  ngOnInit(): void {
    this.getEventDetails();
  }
}

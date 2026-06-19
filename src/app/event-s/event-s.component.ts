import { Component, Input, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ComponentLoaderService } from '../component-loader.service';

@Component({
  selector: 'app-event-s',
  templateUrl: './event-s.component.html',
  styleUrls: ['./event-s.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})

export class EventSComponent implements OnInit {

  @Input() componentData: any = [];
  eventPage: any;

  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    private http: HttpClient, 
    public EventService: ComponentLoaderService,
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

  page: any;
  EventTitle: any;
  event_image_prime: any;
  event_category: any;
  event_start_date: any
  event_end_date: any;
  eventImgGallery: any;
  eventImgURL: any;
  eventDiscription: any;
  nextNavTitle: any;
  nextNavlink: any;
  previousNavTitle: any;
  previousNavlink: any;
  recentEvent: any;
  eventDiscriptionOuter: any;
  dataOne: any;

  getEventDetails() {
    this.EventTitle = null;
    this.event_image_prime = null;
    this.event_category = null;
    this.event_start_date = null;
    this.event_end_date = null;
    this.eventImgGallery = null;
    this.eventImgURL = null;
    this.eventDiscription = null;
    this.eventDiscriptionOuter = null;
    this.nextNavTitle = null;
    this.nextNavlink = null;
    this.previousNavTitle = null;
    this.previousNavlink = null;
    this.recentEvent = null;
    this.cdr.detectChanges();

    if (this.eventPage != null) {
      this.EventService.eventData(this.eventPage).subscribe((res: any) => {
        this.zone.run(() => {
          this.dataOne = res.data1;
          if (this.dataOne != null) {
            this.EventTitle = res.data1.event_title;
            this.recentEvent = res.event_recent;
            this.event_image_prime = res.data1.event_image_prime;
            this.eventImgGallery = res.data1.event_image;
            this.event_category = res.data1.event_category;
            this.event_start_date = res.data1.event_start_date;
            this.event_end_date = res.data1.event_end_date;
            this.eventDiscriptionOuter = res.data1.event_description;
            this.eventImgGallery.forEach((img: any) => {
              this.eventImgURL = img;
            });
            this.eventDiscriptionOuter.forEach((vl: any) => {
              this.eventDiscription = vl;
            });
            this.previousNavlink = 'events/' + res.event_previous.event_url_previous;
            this.nextNavlink = 'events/' + res.event_next.event_url_next;
            this.nextNavTitle = res.event_next.event_title_next;
            this.previousNavTitle = res.event_previous.event_title_previous;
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

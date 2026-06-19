import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentLoaderService } from '../component-loader.service';

@Component({
  selector: 'app-eventsandfests',
  templateUrl: './eventsandfests.component.html',
  styleUrls: ['./eventsandfests.component.css']
})
export class EventsandfestsComponent implements OnInit {
  @Input() componentData: any = [];

  eventPage: any;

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

  page: any;
  eventData: any;
  eventDataMain: any;

  getEventDetails() {
    this.EventService.eventCategory(this.eventPage).subscribe((res: any) => {
      this.zone.run(() => {
        this.eventData = res.data;
        this.cdr.detectChanges();
      });
    });
  }

  ngOnInit(): void {
    this.getEventDetails();
  }

}

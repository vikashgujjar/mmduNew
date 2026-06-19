import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-centreofexcellence',
  templateUrl: './centreofexcellence.component.html',
  styleUrls: ['./centreofexcellence.component.css']
})
export class CentreofexcellenceComponent implements OnInit {
  @Input() componentData: any = [];
  pageUrl: any;
  constructor(private router: Router) {
    this.pageUrl = this.router.url;
    console.log(this.pageUrl);
  }

  ngOnInit(): void {
  }

}

import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-placementtext',
  templateUrl: './placementtext.component.html',
  styleUrls: ['./placementtext.component.css']
})
export class PlacementtextComponent implements OnInit {
  @Input() componentData: any = [];
  pageUrl: any;
  constructor(private router: Router) {
    // console.log(this.router.url);
    this.pageUrl = this.router.url;
  }
  ngOnInit(): void {
  }

}

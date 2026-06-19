import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-careerdevelopmentprogram',
  templateUrl: './careerdevelopmentprogram.component.html',
  styleUrls: ['./careerdevelopmentprogram.component.css']
})
export class CareerdevelopmentprogramComponent implements OnInit {
  @Input() componentData: any = []; pageUrl: any;
  constructor(private router: Router) {
    // console.log(this.router.url);
    this.pageUrl = this.router.url;
  }

  ngOnInit(): void {
  }

}

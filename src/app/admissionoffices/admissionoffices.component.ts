import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admissionoffices',
  templateUrl: './admissionoffices.component.html',
  styleUrls: ['./admissionoffices.component.css']
})
export class AdmissionofficesComponent implements OnInit {
  @Input() componentData: any = [];
  pageUrl: any;
  constructor(private router: Router) {
    // console.log(this.router.url);
    this.pageUrl = this.router.url;
    console.log(this.pageUrl);
  }
  ngOnInit(): void {
  }

}

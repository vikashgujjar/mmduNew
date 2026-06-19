import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-campus-invite',
  templateUrl: './campus-invite.component.html',
  styleUrls: ['./campus-invite.component.css']
})
export class CampusInviteComponent implements OnInit {
  @Input() componentData: any = [];

  pageUrl: any;
  constructor(private router: Router) {
    this.pageUrl = this.router.url;
    console.log(this.pageUrl);
  }
  ngOnInit(): void {
  }

}
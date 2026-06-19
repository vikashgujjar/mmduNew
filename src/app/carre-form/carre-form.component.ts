import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-carre-form',
  templateUrl: './carre-form.component.html',
  styleUrls: ['./carre-form.component.css']
})
export class CarreFormComponent implements OnInit {

  pageUrl: any;
  constructor(private router: Router) {
    this.pageUrl = this.router.url;
    // console.log(this.pageUrl);
  }

  ngOnInit(): void {
  }

}

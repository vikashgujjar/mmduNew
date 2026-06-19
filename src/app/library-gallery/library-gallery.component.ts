import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-library-gallery',
  templateUrl: './library-gallery.component.html',
  styleUrls: ['./library-gallery.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class LibraryGalleryComponent implements OnInit {
  @Input() componentData: any = [];
  pageUrl: any;
  constructor(private router: Router) {
    this.pageUrl = this.router.url;
    console.log(this.pageUrl);
  }

  ngOnInit(): void {
  }

}

import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SafePipe } from '../safe.pipe';
import { Router } from '@angular/router';

@Component({
  selector: 'app-iframe',
  templateUrl: './iframe.component.html',
  styleUrls: ['./iframe.component.css'],
  standalone: true,
  imports: [CommonModule, SafePipe]
})
export class IframeComponent implements OnInit {
  @Input() componentData: any = [];
  pageUrl: any;

  /** How many videos are currently rendered (2 rows x 3 cols = 6) */
  visibleCount = 6;
  private readonly PAGE_SIZE = 6;

  constructor(private router: Router) {
    this.pageUrl = this.router.url;
  }

  ngOnInit(): void {}

  get allVideos(): any[] {
    return this.componentData?.component_sub?.[0]?.component_level1 || [];
  }

  get visibleVideos(): any[] {
    return this.allVideos.slice(0, this.visibleCount);
  }

  get totalVideos(): number {
    return this.allVideos.length;
  }

  get hasMore(): boolean {
    return this.visibleCount < this.totalVideos;
  }

  get remainingCount(): number {
    return this.totalVideos - this.visibleCount;
  }

  loadMore(): void {
    this.visibleCount = Math.min(this.visibleCount + this.PAGE_SIZE, this.totalVideos);
  }

  showAll(): void {
    this.visibleCount = this.totalVideos;
  }

  showLess(): void {
    this.visibleCount = this.PAGE_SIZE;
    // Scroll back to the section top after collapsing
    const el = document.getElementById('video-gallery-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

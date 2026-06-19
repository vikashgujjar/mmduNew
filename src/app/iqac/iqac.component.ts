import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-iqac',
  templateUrl: './iqac.component.html',
  styleUrls: ['./iqac.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class IqacComponent implements OnInit {
  @Input() componentData: any = [];
  pageUrl: any;
  public activeTabIndex = 0;

  constructor(private router: Router) {
    this.pageUrl = this.router.url;
  }

  ngOnInit(): void {
  }

  setActiveTab(index: number): void {
    this.activeTabIndex = index;
  }
  // Separate level3 items into table data and HTML content
  separateLevel3Content(level3Items: any[]): { tableItems: any[], htmlItems: any[] } {
    const tableItems: any[] = [];
    const htmlItems: any[] = [];

    level3Items.forEach((item) => {
      // If item has a link OR doesn't contain HTML tags, treat as table item
      if (item.component_level3_link && item.component_level3_link !== '') {
        tableItems.push(item);
      }
      // If item contains HTML tags and no link, treat as HTML content
      else if (item.component_level3_title && this.hasHtmlTags(item.component_level3_title)) {
        htmlItems.push(item);
      }
      // Plain text without link (edge case)
      else if (item.component_level3_title && item.component_level3_title.trim() !== '') {
        tableItems.push(item);
      }
    });

    return { tableItems, htmlItems };
  }
  getTabId(title: string): string {
    return title ? title.replace(/\s+/g, '').replace(/[^a-zA-Z0-9]/g, '') : 'tab';
  }
  // Add these methods to your component class (e.g., iqac.component.ts)

  getValidLevel3Items(level2: any): any[] {
    if (!level2.component_level3) return [];
    return level2.component_level3.filter((l3: any) =>
      l3.component_level3_title && l3.component_level3_title.trim() !== ''
    );
  }

  getValidLevel2Items(level1: any): any[] {
    if (!level1.component_level2) return [];
    return level1.component_level2.filter((l2: any) =>
      l2.component_level2_title && l2.component_level2_title.trim() !== ''
    );
  }

  isImageLink(link: string): boolean {
    if (!link) return false;
    return link.includes('.webp') || link.includes('.jpg') || link.includes('.png');
  }

  hasHtmlTags(text: string): boolean {
    if (!text) return false;
    return text.includes('<');
  }
}

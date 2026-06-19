import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent implements OnInit {
  @Input() componentData: any = [];

  activeTab   = 0;   // which component_sub category is open
  activeIndex: number | null = null;  // which accordion item is open

  ngOnInit(): void {}

  selectTab(tabIndex: number): void {
    this.activeTab   = tabIndex;
    this.activeIndex = null;   // collapse all when switching tab
  }

  toggle(i: number): void {
    this.activeIndex = this.activeIndex === i ? null : i;
  }

  hasTabs(): boolean {
    return this.componentData?.component_sub?.length > 1;
  }
}

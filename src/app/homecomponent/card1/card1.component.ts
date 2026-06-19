import { Component, Input, OnInit, CUSTOM_ELEMENTS_SCHEMA, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import $ from 'jquery';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card1',
  templateUrl: './card1.component.html',
  styleUrls: ['./card1.component.css'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Card1Component implements OnInit {
  @Input() public componentData: any = [];
  activeFilter: string = 'all';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit(): void {
    // jQuery logic removed to prevent global DOM thrashing and forced reflows.
    // Filtering logic is now handled via Angular template bindings.
  }

  setFilter(value: string) {
    this.activeFilter = value;
    // Note: The actual showing/hiding should be handled in the template using [hidden] or *ngIf
    // for maximum performance.
  }
}

import { Component, Input, OnInit } from '@angular/core';
import { SeoService } from '../service/seo.service';

/**
 * CMS-provided canonical override. HomeComponent already sets a canonical for
 * every page from its URL; this replaces it when the CMS supplies one.
 */
@Component({
  selector: 'app-canonical',
  templateUrl: './canonical.component.html',
  styleUrls: ['./canonical.component.css']
})
export class CanonicalComponent implements OnInit {
  @Input() componentData: any = [];
  constructor(private seo: SeoService) { }

  ngOnInit(): void {
    this.canonical();
  }

  canonical() {
    const href = this.componentData?.component_sub?.[0]?.component_level1?.[0]?.component_level1_link;
    if (typeof href === 'string' && /^https?:\/\//i.test(href.trim())) {
      this.seo.setCanonical(href.trim());
    }
  }
}

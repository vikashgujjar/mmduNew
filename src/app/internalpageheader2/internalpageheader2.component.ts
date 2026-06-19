import { Component, Input, OnInit, CUSTOM_ELEMENTS_SCHEMA, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ScriptLoaderService } from '../script-loader.service';

@Component({
  selector: 'app-internalpageheader2',
  templateUrl: './internalpageheader2.component.html',
  styleUrls: ['./internalpageheader2.component.css'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Internalpageheader2Component implements OnInit {
  @Input() componentData: any = [];

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private scriptLoader: ScriptLoaderService
  ) { }

  ngOnInit(): void {
    // Search script is now handled via ScriptLoaderService to improve performance
  }

  loadSearchScript(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scriptLoader.loadSearchScript();
    }
  }

}

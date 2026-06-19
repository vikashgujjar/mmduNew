import { Component, Input, OnInit, PLATFORM_ID, Inject, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { isPlatformBrowser, CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ScriptLoaderService } from '../script-loader.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule, NgOptimizedImage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class NavbarComponent implements OnInit {
  @Input() public componentData: any = [];
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private scriptLoader: ScriptLoaderService
  ) { }

  ngOnInit(): void {
  }

  loadSearchScript(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scriptLoader.loadSearchScript();
      this.scriptLoader.loadBootstrap();
    }
  }



}

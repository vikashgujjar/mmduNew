import {
  AfterViewInit,
  Component,
  Inject,
  OnDestroy,
  PLATFORM_ID,
  Renderer2
} from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { ScriptLoaderService } from '../script-loader.service';

@Component({
  selector: 'app-app-enquiry-panel',
  standalone: true,
  imports: [],
  templateUrl: './app-enquiry-panel.component.html',
  styleUrl: './app-enquiry-panel.component.css'
})
export class AppEnquiryPanelComponent implements AfterViewInit, OnDestroy {
  private panel: HTMLElement | null = null;
  private tab: HTMLElement | null = null;

  private isMobile = false;
  private hasUserClosed = false;

  private unlistenClick: (() => void) | null = null;
  private unlistenResize: (() => void) | null = null;

  constructor(
    private renderer: Renderer2,
    private scriptLoader: ScriptLoaderService,
    @Inject(PLATFORM_ID) private platformId: Object,
    @Inject(DOCUMENT) private document: Document
  ) { }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.panel = this.document.getElementById('enquiry-panel');
    this.tab = this.document.getElementById('enquiry-tab');

    if (!this.panel || !this.tab) return;

    // tab click -> open/close
    this.unlistenClick = this.renderer.listen(this.tab, 'click', () => {
      this.toggleOpen();
    });

    this.applyBehavior();

    // resize behavior
    this.unlistenResize = this.renderer.listen('window', 'resize', () => {
      this.applyBehavior();
    });

    // Load Widget Script via central service
    setTimeout(() => {
      this.scriptLoader.loadNPFWidgetScript();
    }, 200);
  }

  private applyBehavior(): void {
    if (!this.panel) return;
    this.isMobile = window.innerWidth <= 767;
    this.removeOpenClass();
  }

  private toggleOpen(): void {
    if (!this.panel) return;

    const isOpen = this.panel.classList.contains('enquiry-open');

    if (isOpen) {
      this.hasUserClosed = true;
      this.removeOpenClass();
    } else {
      this.hasUserClosed = false;
      this.addOpenClass();
    }
  }

  private addOpenClass(): void {
    if (!this.panel) return;
    this.renderer.addClass(this.panel, 'enquiry-open');
  }

  private removeOpenClass(): void {
    if (!this.panel) return;
    this.renderer.removeClass(this.panel, 'enquiry-open');
  }

  ngOnDestroy(): void {
    if (this.unlistenClick) {
      this.unlistenClick();
      this.unlistenClick = null;
    }
    if (this.unlistenResize) {
      this.unlistenResize();
      this.unlistenResize = null;
    }
  }
}

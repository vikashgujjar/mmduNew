import {
  Component,
  Input,
  OnInit,
  HostListener,
  ElementRef,
  Renderer2,
  AfterViewInit,
  OnDestroy,
  ChangeDetectionStrategy,
  NgZone,
  CUSTOM_ELEMENTS_SCHEMA
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ScriptLoaderService } from '../script-loader.service';
import { Inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-internalpageheader3',
  templateUrl: './internalpageheader3.component.html',
  styleUrls: ['./internalpageheader3.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Internalpageheader3Component implements OnInit, AfterViewInit, OnDestroy {

  private _componentData: any = [];

  @Input()
  set componentData(val: any) {
    this._componentData = val;
    
    // When data is updated (e.g. from API), wait for DOM to render, then setup events
    if (typeof window !== 'undefined') {
      this.ngZone.runOutsideAngular(() => {
        setTimeout(() => {
          this.setupDropdownEvents();
          this.hideAllL3Elements();
        }, 150);
      });
    }
  }

  get componentData(): any {
    return this._componentData;
  }

  // Mobile navigation state
  isMobileNavExpanded = false;
  openDropdowns: { [key: string]: boolean } = {};

  // Mobile menu state management
  private openLevel2Items = new Set<string>();
  private openLevel3Items = new Set<string>();
  private readonly mobileBreakpoint = 768;

  // Event listeners
  private mouseEnterListener: ((event: Event) => void) | null = null;
  private mouseLeaveListener: ((event: Event) => void) | null = null;
  private documentClickListener: ((event: Event) => void) | null = null;

  // Performance optimization
  private scrollTimeout: number | null = null;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private ngZone: NgZone,
    private scriptLoader: ScriptLoaderService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  loadSearchScript(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scriptLoader.loadSearchScript();
    }
  }

  ngOnInit(): void {
    // Initialization will happen in AfterViewInit
  }

  ngAfterViewInit(): void {
    // Run outside Angular zone for better performance
    this.ngZone.runOutsideAngular(() => {
      // Use setTimeout to ensure DOM is fully rendered
      setTimeout(() => {
        this.setupDocumentClickListener();
      }, 100);
    });
  }

  ngOnDestroy(): void {
    this.cleanup();
  }

  /**
   * Helper method to check if Level 2 item has Level 3 data
   */
  hasLevel2Data(level1Item: any): boolean {
    return level1Item.component_level2 && level1Item.component_level2.length > 0;
  }

  hasLevel3Data(level2Item: any): boolean {
    return level2Item.component_level3 && level2Item.component_level3.length > 0;
  }

  // True only when L1 has meaningful dropdown content:
  // more than one L2 item, OR a single L2 whose L3 list has at least one non-empty title.
  hasRealSubmenu(level1Item: any): boolean {
    const l2 = level1Item.component_level2;
    if (!l2 || l2.length === 0) return false;
    if (l2.length > 1) return true;
    return l2[0].component_level3?.some((l3: any) => l3.component_level3_title?.trim());
  }

  // True only when L2 has L3 items with non-empty titles.
  hasRealLevel3(level2Item: any): boolean {
    return level2Item.component_level3?.some((l3: any) => l3.component_level3_title?.trim());
  }

  /**
   * Helper method to check if Level 3 item has Level 4 data
   */
  hasLevel4Data(level3Item: any): boolean {
    return level3Item.component_level4 && level3Item.component_level4.length > 0;
  }

  /**
   * Cleanup all event listeners and timeouts
   */
  private cleanup(): void {
    // Clear timeouts
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
    }

    // Remove body classes
    this.renderer.removeClass(document.body, 'mobile-nav-open');

    // Remove dropdown listeners
    if (this.mouseEnterListener) {
      document.removeEventListener('mouseenter', this.mouseEnterListener, true);
    }

    if (this.mouseLeaveListener) {
      document.removeEventListener('mouseleave', this.mouseLeaveListener, true);
    }

    // Remove document click listener
    if (this.documentClickListener) {
      document.removeEventListener('click', this.documentClickListener);
    }
  }

  // Mobile Navigation Methods
  toggleMobileNav(): void {
    this.ngZone.run(() => {
      this.isMobileNavExpanded = !this.isMobileNavExpanded;

      // Lock/unlock body scroll
      if (this.isMobileNavExpanded) {
        this.renderer.addClass(document.body, 'mobile-nav-open');
      } else {
        this.renderer.removeClass(document.body, 'mobile-nav-open');
        this.resetMobileMenuStates();
      }
    });
  }

  closeMobileNav(): void {
    this.ngZone.run(() => {
      this.isMobileNavExpanded = false;
      this.renderer.removeClass(document.body, 'mobile-nav-open');
      this.resetMobileMenuStates();
    });
  }

  private resetMobileMenuStates(): void {
    this.openDropdowns = {};
    this.openLevel2Items.clear();
    this.openLevel3Items.clear();
  }

  toggleDropdown(itemId: string): void {
    this.openDropdowns[itemId] = !this.openDropdowns[itemId];

    if (!this.openDropdowns[itemId]) {
      this.openLevel2Items.clear();
      this.openLevel3Items.clear();
    } else if (!this.isMobile()) {
      // Auto-open the first L2 item when a mega-menu dropdown opens on DESKTOP only.
      // On mobile the accordion starts fully collapsed so the user taps to expand.
      const firstL2Id = this.getFirstL2IdForLevel1(itemId);
      if (firstL2Id) {
        this.openLevel2Items.clear();
        this.openLevel3Items.clear();
        this.openLevel2Items.add('L2_' + firstL2Id);
      }
    }
  }

  isDropdownOpen(itemId: string): boolean {
    return !!this.openDropdowns[itemId];
  }

  isLevel2Open(id: string): boolean {
    return this.openLevel2Items.has(id);
  }

  isLevel3Open(id: string): boolean {
    return this.openLevel3Items.has(id);
  }

  handleMobileMenuClick(event: Event, id: string, hasChildren: boolean): void {
    if (this.isMobileNavExpanded && hasChildren) {
      event.preventDefault();

      if (id.startsWith('L2_')) {
        this.toggleLevel2(id);
      } else if (id.startsWith('L3_')) {
        this.toggleLevel3(id);
      }
    }
    // If hasChildren is false, the default click behavior (navigation) will occur
  }

  private toggleLevel2(id: string): void {
    if (this.openLevel2Items.has(id)) {
      this.openLevel2Items.delete(id);
      this.closeLevel3ItemsUnder(id);
    } else {
      this.openLevel2Items.clear();
      this.openLevel3Items.clear();
      this.openLevel2Items.add(id);
    }
  }

  private toggleLevel3(id: string): void {
    if (this.openLevel3Items.has(id)) {
      this.openLevel3Items.delete(id);
    } else {
      this.openLevel3Items.add(id);
    }
  }

  private closeLevel3ItemsUnder(level2Id: string): void {
    const level2ItemId = level2Id.replace('L2_', '');
    const level3IdsToRemove: string[] = [];

    this.openLevel3Items.forEach(id => {
      if (this.belongsToLevel2(id, level2ItemId)) {
        level3IdsToRemove.push(id);
      }
    });

    level3IdsToRemove.forEach(id => this.openLevel3Items.delete(id));
  }

  private belongsToLevel2(level3Id: string, level2ItemId: string): boolean {
    const level3ItemId = level3Id.replace('L3_', '');

    return this.componentData?.component_sub?.[0]?.component_level1?.some((cl1: any) =>
      cl1.component_level2?.some((cl2: any) =>
        cl2.component_level2_id === level2ItemId &&
        cl2.component_level3?.some((cl3: any) => cl3.component_level3_id === level3ItemId)
      )
    );
  }

  /** Get first L2 ID for a given L1 item – used for mobile auto-open */
  private getFirstL2IdForLevel1(level1Id: string): string | null {
    const cl1 = this.componentData?.component_sub?.[0]?.component_level1?.find(
      (item: any) => item.component_level1_id === level1Id
    );
    return cl1?.component_level2?.[0]?.component_level2_id || null;
  }

  /** Remove mega-active highlight from all L2 links (desktop) */
  private clearActiveL2(): void {
    document.querySelectorAll('.L2.mega-active').forEach(el => {
      el.classList.remove('mega-active');
    });
  }

  /** Set mega-active highlight on a specific L2 link (desktop) */
  private setActiveL2(element: HTMLElement): void {
    element.classList.add('mega-active');
  }

  isMobile(): boolean {
    return typeof window !== 'undefined' && window.innerWidth <= this.mobileBreakpoint;
  }

  // Dropdown Events for Desktop
  private setupDropdownEvents(): void {
    // Clean up previous document listeners if setup is called multiple times
    if (this.mouseEnterListener) {
      document.removeEventListener('mouseenter', this.mouseEnterListener, true);
    }
    if (this.mouseLeaveListener) {
      document.removeEventListener('mouseleave', this.mouseLeaveListener, true);
    }

    // Auto-activate first L2 when a megamenu item is entered (desktop)
    const megamenuItems = this.el.nativeElement.querySelectorAll('.main-header__nav li.megamenu');
    megamenuItems.forEach((megaItem: Element) => {
      megaItem.addEventListener('mouseenter', () => {
        const firstL2 = megaItem.querySelector('.L2') as HTMLElement;
        if (firstL2 && firstL2.id && !megaItem.querySelector('.L2.mega-active')) {
          this.hideAllL3Elements();
          this.clearActiveL2();
          const id = firstL2.id.split('_')[1];
          this.showL3Elements(id);
          this.setActiveL2(firstL2);
        }
      });

      megaItem.addEventListener('mouseleave', () => {
        this.hideAllL3Elements();
        this.clearActiveL2();
      });
    });

    this.mouseEnterListener = (event: Event) => {
      if (!this.isElement(event.target)) return;

      const target = event.target as HTMLElement;
      const l2Element = this.findClosest(target, '.L2') as HTMLElement;

      if (l2Element && l2Element.id) {
        this.hideAllL3Elements();
        this.clearActiveL2();
        const id = l2Element.id.split('_')[1];
        this.showL3Elements(id);
        this.setActiveL2(l2Element);
      }
    };

    this.mouseLeaveListener = (event: Event) => {
      if (!this.isElement(event.target)) return;

      const target = event.target as HTMLElement;
      const navElement = this.findClosest(target, '.navigation-container, .main-header');

      if (navElement) {
        if (this.scrollTimeout) {
          clearTimeout(this.scrollTimeout);
        }

        // add small buffer to avoid flicker when moving between columns
        this.scrollTimeout = window.setTimeout(() => {
          const isHoveringNav = document.querySelector('.navigation-container:hover, .main-header:hover');
          if (!isHoveringNav) {
            this.hideAllL3Elements();
            this.clearActiveL2();
          }
        }, 220);
      }
    };

    document.addEventListener('mouseenter', this.mouseEnterListener, true);
    document.addEventListener('mouseleave', this.mouseLeaveListener, true);
  }

  private setupDocumentClickListener(): void {
    this.documentClickListener = (event: Event) => {
      if (!this.isElement(event.target)) return;

      const target = event.target as HTMLElement;
      const mobileNavElement = this.findClosest(target, '.mobile-nav__wrapper');
      const togglerElement = this.findClosest(target, '.mobile-nav__toggler');

      if (!mobileNavElement && !togglerElement && this.isMobileNavExpanded) {
        this.closeMobileNav();
      }
    };

    document.addEventListener('click', this.documentClickListener);
  }

  /**
   * Check if target is an Element (fixes the closest error)
   */
  private isElement(target: EventTarget | null): target is Element {
    return target instanceof Element;
  }

  /**
   * Safe alternative to closest() method
   */
  private findClosest(element: Element, selector: string): Element | null {
    if (!element || typeof element.closest !== 'function') {
      return null;
    }

    try {
      return element.closest(selector);
    } catch (error) {
      // Fallback for browsers that don't support closest
      let current = element;
      while (current && current !== document.documentElement) {
        if (current.matches && current.matches(selector)) {
          return current;
        }
        current = current.parentElement as Element;
      }
      return null;
    }
  }

  private hideAllL3Elements(): void {
    const allL3Elements = document.querySelectorAll('.L3.visible');
    allL3Elements.forEach(el => {
      el.classList.remove('visible');
    });
  }

  private showL3Elements(id: string): void {
    const targetL3Elements = document.querySelectorAll(`#L3_${id}`);
    targetL3Elements.forEach(el => {
      el.classList.add('visible');
    });
  }

  onLevel2Hover(level2Id: string): void {
    this.hideAllL3Elements();
    this.showL3Elements(level2Id);
  }

  onLevel2Leave(): void {
    this.hideAllL3Elements();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    if (!this.isMobile()) {
      this.resetMobileMenuStates();
    }
  }

  /**
   * Track by functions for better performance
   */
  trackByLevel1(index: number, item: any): any {
    return item.component_level1_id || index;
  }

  trackByLevel2(index: number, item: any): any {
    return item.component_level2_id || index;
  }

  trackByLevel3(index: number, item: any): any {
    return item.component_level3_id || index;
  }

  trackByLevel4(index: number, item: any): any {
    return item.component_level4_id || index;
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    const element = document.querySelector('.main-header') as HTMLElement;

    if (window.scrollY > 100) {
      element.classList.add('stickyActive');
    } else {
      element.classList.remove('stickyActive');
    }
  }
} 

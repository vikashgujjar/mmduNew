import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, Input } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ScriptLoaderService } from '../script-loader.service';

declare var $: any;

interface SpecializationItem {
  title: string;
  image: string;
}

interface PlacementCarouselItem {
  title: string;
  image: string;
}

interface VideoItem {
  id: string;
  title: string;
}

@Component({
  selector: 'app-dmission-module',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dmission-module.component.html',
  styleUrl: './dmission-module.component.css'
})
export class DmissionModuleComponent implements AfterViewInit, OnDestroy {

  @Input() componentData: any = [];

  readonly videos: VideoItem[] = [
    { id: 'rGpm2J8iFrc', title: 'Proud Moment for MM(DU) | Service Now' },
    { id: '5ucpvUfbmGA', title: 'Heartiest Congratulations to our Brilliant Students for Getting Placed with Morgan Stanley | MMDU' },
    { id: '8GoZB9SHggo', title: 'Meet Pardhan, our shining MBA star, who turned his hard work into success with a placement | MMDU' },
    { id: 'L6crN_yYhbY', title: 'Meet our proud MBA student, Harleen Kaur | MMDU | 2025' },
    { id: 'aduL0S7icc0', title: 'Our Brilliant BBA Student has now been placed with Lenskart | MMDU | 2025' },
    { id: 'snrQNWqlfmM', title: 'BBA student getting placed with Dell Technologies | MMDU Placements' },
  ];

  activeVideoId: string | null = null;

  // ---------- /ai-ignite page content ----------
  readonly aiHighlights = [
    { icon: 'fa-solid fa-indian-rupee-sign', label: '100% FREE' },
    { icon: 'fa-solid fa-laptop', label: 'ONLINE' },
    { icon: 'fa-solid fa-chalkboard-user', label: '5 INTERACTIVE SESSIONS' },
    { icon: 'fa-solid fa-award', label: 'CERTIFICATE FROM MM(DU)' },
  ];

  readonly aiLearnings = [
    { icon: 'fa-solid fa-brain', text: 'Understand Artificial Intelligence and its applications in everyday life.' },
    { icon: 'fa-solid fa-book-open-reader', text: 'Use AI tools for studies, assignments, presentations and project work.' },
    { icon: 'fa-solid fa-photo-film', text: 'Explore AI-powered tools for creating images, videos and digital content.' },
    { icon: 'fa-solid fa-briefcase', text: 'Learn about future career opportunities in AI and emerging technologies.' },
    { icon: 'fa-solid fa-robot', text: 'Discover exciting technologies such as Robotics, Drones and Cybersecurity.' },
  ];

  readonly aiSessions = [
    {
      title: 'AI in Everyday Life',
      subtitle: 'Understanding AI and Its Applications',
      text: 'Discover what Artificial Intelligence is and how it is being used in education, healthcare, business and everyday activities.'
    },
    {
      title: 'AI for Students',
      subtitle: 'Smart Study, Board Exam Preparation and Project Work',
      text: 'Explore how AI tools can help you understand difficult subjects, prepare notes, revise lessons, solve problems and work on school projects.'
    },
    {
      title: 'Explore AI Tools',
      subtitle: 'Create Presentations, Images, Videos and Content Using AI',
      text: 'Get practical exposure to popular AI tools and learn how to create presentations, images, videos and other digital content.'
    },
    {
      title: 'AI and Future Careers',
      subtitle: 'Opportunities After Class 12',
      text: 'Discover career opportunities in Artificial Intelligence, Data Science, Computer Science and other emerging technology fields.'
    },
    {
      title: 'Beyond AI',
      subtitle: 'Robotics, Drones, Cybersecurity and Emerging Technologies',
      text: 'Explore the exciting world of Robotics, Drones, Cybersecurity and other technologies shaping the future.'
    },
  ];

  readonly aiProgramDetails = [
    { icon: 'fa-solid fa-layer-group', value: '5', label: 'Total Sessions' },
    { icon: 'fa-solid fa-clock', value: '1.5 Hours', label: 'Per Session' },
    { icon: 'fa-solid fa-wifi', value: 'Online', label: 'Mode' },
    { icon: 'fa-solid fa-calendar-week', value: '2 / Week', label: 'Frequency' },
    { icon: 'fa-solid fa-gift', value: 'FREE', label: 'Registration Fee' },
  ];

  readonly aiWhyJoin = [
    'Learn about technologies shaping the future.',
    'Discover AI tools that can make learning easier and more interesting.',
    'Get practical exposure to Artificial Intelligence.',
    'Explore career options after Class 12.',
    'Learn directly from university faculty.',
    'Receive a certificate from MM(DU) at no cost.',
  ];

  /** REGISTER NOW buttons open the side enquiry panel that holds the aspirant form. */
  openEnquiryPanel(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    document.getElementById('enquiry-panel')?.classList.add('enquiry-open');
  }

  /** Created once: a new SafeResourceUrl on every change detection would reload the iframe. */
  readonly aspirantFormUrl: SafeResourceUrl;

  private mq?: MediaQueryList;
  private readonly mqChangeHandler = () => this.setInitialState();
  private readonly navScrollHandler = () => this.handleNavScroll();

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private scriptLoader: ScriptLoaderService,
    private sanitizer: DomSanitizer,
    private router: Router
  ) {
    this.aspirantFormUrl = this.sanitizer.bypassSecurityTrustResourceUrl('https://aspirant.mmadmission.edu.in/register');
  }

  /** True on /ai-ignite (ignores query string, fragment and trailing slash). */
  get isAiIgnitePage(): boolean {
    const path = this.router.url.split(/[?#]/)[0].replace(/\/+$/, '');
    return path === '/ai-ignite';
  }

  get heroBackgroundImage(): string {
    const apiImage = this.componentData?.component_sub?.[0]?.component_level1?.[0]?.component_level1_link;
    return apiImage ? `url(${apiImage})` : '';
  }

  private get specializationSub(): any {
    const subs = this.componentData?.component_sub ?? [];
    return subs.find((sub: any) => sub?.component_sub_link === 'speclization');
  }

  get specializationTitle(): string {
    return this.specializationSub?.component_level1?.[0]?.component_level1_title ?? '';
  }

  get specializationItems(): SpecializationItem[] {
    const levels1 = this.specializationSub?.component_level1 ?? [];
    const items: SpecializationItem[] = [];

    for (const l1 of levels1) {
      for (const l2 of l1?.component_level2 ?? []) {
        if (l2?.component_level2_link) {
          items.push({
            title: l2?.component_level2_title ?? '',
            image: l2.component_level2_link
          });
        }
      }
    }

    return items;
  }

  private get placementCarouselSub(): any {
    const subs = this.componentData?.component_sub ?? [];
    return subs.find((sub: any) => sub?.component_sub_link === 'placementCarousel');
  }

  get placementCarouselItems(): PlacementCarouselItem[] {
    const levels1 = this.placementCarouselSub?.component_level1 ?? [];
    return levels1
      .filter((l1: any) => !!l1?.component_level1_link)
      .map((l1: any) => ({
        title: l1?.component_level1_title ?? '',
        image: l1.component_level1_link
      }));
  }

  playVideo(id: string): void {
    this.activeVideoId = id;
  }

  getEmbedUrl(id: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${id}?autoplay=1`);
  }

  videoThumbnail(id: string): string {
    return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // Critical path: above-the-fold interactivity only. Everything with a
    // network/JS cost (styles, carousels, third-party widget) is deferred
    // off the main thread so it doesn't compete with LCP/FCP.
    this.initEnquiryPanel();
    this.initNavScroll();
    this.loadStyles();

    this.runOnIdle(() => {
      // /ai-ignite shows the aspirant iframe instead, so skip the NPF widget script there.
      if (!this.isAiIgnitePage) this.scriptLoader.loadNPFWidgetScript();
      this.initCarousels();
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    window.removeEventListener('scroll', this.navScrollHandler);
    if (this.mq) {
      if (this.mq.removeEventListener) {
        this.mq.removeEventListener('change', this.mqChangeHandler);
      } else {
        window.removeEventListener('resize', this.mqChangeHandler);
      }
    }
  }

  private runOnIdle(task: () => void): void {
    const win = window as any;
    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(task, { timeout: 2000 });
    } else {
      setTimeout(task, 200);
    }
  }

  private loadStyles(): Promise<void[]> {
    const base = 'assets/css/admission/';
    return Promise.all([
      this.scriptLoader.loadStyle('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css'),
      this.scriptLoader.loadStyle(base + 'menu.css'),
      this.scriptLoader.loadStyle(base + 'style.css'),
      this.scriptLoader.loadStyle(base + 'skyblue-theme.css'),
      this.scriptLoader.loadStyle(base + 'responsive.css'),
    ]);
  }

  private async initCarousels(): Promise<void> {
    try {
      await this.scriptLoader.loadJQuery();
      if (!$.fn.owlCarousel) {
        await this.scriptLoader.loadJQueryPlugin('/assets/js/owl.carousel.min.js');
      }

      $('.home-2-about').owlCarousel({
        loop: true,
        autoplay: true,
        autoplayTimeout: 2500,
        smartSpeed: 1200,
        margin: 30,
        items: 1,
        nav: true,
        dots: false,
        responsive: {
          0: { items: 1 },
          640: { items: 2 },
          768: { items: 2 },
          991: { items: 2 },
          1024: { items: 3 },
          1280: { items: 3 },
        },
        navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
      });

      $('.video-carousel-two').owlCarousel({
        // loop:false — Owl clones DOM nodes for seamless looping, and those
        // clones don't carry Angular's (click) listeners, which would silently
        // break the play button on the click-to-load video facade.
        loop: false,
        autoplay: false,
        autoplayTimeout: 2500,
        smartSpeed: 1200,
        margin: 30,
        nav: true,
        dots: false,
        navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
        responsive: {
          0: { items: 1 },
          640: { items: 2 },
          768: { items: 2 },
          991: { items: 2 },
          1024: { items: 2 },
          1280: { items: 2 },
        },
      });
    } catch (err) {
      console.warn('Failed to initialize admission carousels', err);
    }
  }

  private initNavScroll(): void {
    this.handleNavScroll();
    window.addEventListener('scroll', this.navScrollHandler, { passive: true });
  }

  private handleNavScroll(): void {
    const nav = document.querySelector('.wsmainfull');
    if (!nav) return;

    const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (scrollY > 80) {
      nav.classList.add('scroll');
    } else {
      nav.classList.remove('scroll');
    }
  }

  private initEnquiryPanel(): void {
    const panel = document.getElementById('enquiry-panel');
    const tab = document.getElementById('enquiry-tab');
    const box = document.getElementById('enquiry-box');

    if (!panel || !tab) return;

    this.mq = window.matchMedia('(max-width: 767px)');

    tab.addEventListener('click', (e) => {
      e.stopPropagation();
      panel.classList.toggle('enquiry-open');
    });

    if (box) {
      box.addEventListener('click', (e) => e.stopPropagation());
      box.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });
    }

    this.setInitialState();

    if (this.mq.addEventListener) {
      this.mq.addEventListener('change', this.mqChangeHandler);
    } else {
      window.addEventListener('resize', this.mqChangeHandler);
    }
  }

  private setInitialState(): void {
    const panel = document.getElementById('enquiry-panel');
    if (!panel || !this.mq) return;

    if (this.mq.matches) {
      panel.classList.remove('enquiry-open');
    } else {
      panel.classList.add('enquiry-open');
    }
  }
}

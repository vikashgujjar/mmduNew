import { Component, Input, OnInit, CUSTOM_ELEMENTS_SCHEMA, Renderer2, ElementRef, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class FooterComponent implements OnInit {
  @Input() public componentData: any = [];

  constructor(
    private renderer: Renderer2,
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.setupMarqueeListeners();
    }
  }

  private setupMarqueeListeners(): void {
    // Find all marquee elements within this component
    const marquees = this.el.nativeElement.querySelectorAll('marquee');
    
    marquees.forEach((marquee: any) => {
      this.renderer.listen(marquee, 'mouseover', () => {
        this.renderer.setAttribute(marquee, 'scrollamount', '0');
      });
      
      this.renderer.listen(marquee, 'mouseout', () => {
        this.renderer.setAttribute(marquee, 'scrollamount', '5');
      });
    });
  }
}

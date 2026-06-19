import { Component, Input, OnInit, OnDestroy, HostListener, ChangeDetectorRef, NgZone } from '@angular/core';
import { ComponentLoaderService } from '../component-loader.service';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-e-content-block',
  templateUrl: './e-content-block.component.html',
  styleUrls: ['./e-content-block.component.css']
})
export class EContentBlockComponent implements OnInit, OnDestroy {

  // Data properties
  instituteData: any = null;
  departmentData: any = null;
  contentData: any = null;

  // Current view state
  currentView: 'institutes' | 'departments' | 'content' = 'institutes';
  currentInstituteId: string = '';
  currentContentId: string = '';
  currentInstitute: any = null;
  currentUrlPath: string = '';
  currentDepartmentName: string = ''; // Added for department name in sidebar

  // Content view specific properties
  selectedFaculty: any = null;
  currentVideo: string = '';
  currentVideoTitle: string = '';

  // Loading states
  loading = {
    institute: false,
    department: false,
    content: false
  };

  private routeSubscription: Subscription = new Subscription();

  constructor(
    private ContentService: ComponentLoaderService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) { }

  ngOnInit(): void {
    // Subscribe to router events for more reliable route change detection
    this.routeSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.zone.run(() => {
        this.handleRouteChange();
        this.cdr.detectChanges();
      });
    });

    // Handle initial route
    this.handleRouteChange();

    // Load institute details initially
    this.loadInstituteDetails();
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
  }

  handleRouteChange(): void {
    const url = this.router.url;
    console.log('Current URL:', url);

    // Extract the path after e-content
    const pathParts = url.split('/');

    if (pathParts.length === 2 && pathParts[1] === 'e-content') {
      // Base route: /e-content
      this.currentView = 'institutes';
      this.resetToInstitutes();
    } else if (pathParts.length === 3) {
      // Institute/Department route: /e-content/department-of-law
      this.currentUrlPath = pathParts[2];
      this.handleInstituteRoute();
    }
    // Removed the 4-part URL handling since we don't change URL for content view
  }

  // UPDATED: Renamed method for clarity
  handleInstituteRoute(): void {
    // Find institute by URL path
    if (this.instituteData) {
      const institute = this.findInstituteByUrlPath(this.currentUrlPath);

      if (institute) {
        this.currentInstitute = institute;
        this.currentInstituteId = institute.institute_id;

        // ALWAYS show department list - removed department count condition
        this.currentView = 'departments';
        this.loadDepartmentDetails(institute.institute_id);
      } else {
        // Institute not found, redirect to institutes
        this.router.navigate(['/e-content']);
      }
      this.cdr.detectChanges();
    }
  }

  findInstituteByUrlPath(urlPath: string): any {
    if (!this.instituteData) return null;
    return this.instituteData.find((institute: any) => {
      const instituteUrlPath = this.extractUrlPath(institute.institute_url);
      return instituteUrlPath === urlPath;
    });
  }

  extractUrlPath(fullUrl: string): string {
    // Extract path from URL like "https://www.mmumullana.org/e-content/department-of-law/"
    // Returns "department-of-law"
    console.log(fullUrl);
    if (!fullUrl) return '';
    const urlParts = fullUrl.split('/');
    const eContentIndex = urlParts.findIndex(part => part === 'e-content');
    if (eContentIndex !== -1 && urlParts[eContentIndex + 1]) {
      return urlParts[eContentIndex + 1];
    }

    return '';
  }

  loadInstituteDetails(): void {
    this.loading.institute = true;
    this.cdr.detectChanges();
    
    this.ContentService.instituteDetail().subscribe({
      next: (response: any) => {
        this.zone.run(() => {
          this.instituteData = response.institute_detail;
          this.loading.institute = false;
          console.log('Institute details loaded:', response);

          // Handle route after data is loaded
          if (this.currentUrlPath) {
            this.handleInstituteRoute();
          }
          this.cdr.detectChanges();
        });
      },
      error: (error) => {
        this.zone.run(() => {
          console.error('Error loading institute details:', error);
          this.loading.institute = false;
          this.cdr.detectChanges();
        });
      }
    });
  }

  loadDepartmentDetails(instituteId: string): void {
    if (!instituteId) {
      console.warn('Institute ID is required');
      this.router.navigate(['/e-content']);
      return;
    }

    this.loading.department = true;
    this.cdr.detectChanges();

    this.ContentService.departmentDetail(instituteId).subscribe({
      next: (response: any) => {
        this.zone.run(() => {
          this.departmentData = response.department_detail;
          this.loading.department = false;
          console.log('Department details loaded:', response);
          this.cdr.detectChanges();
        });
      },
      error: (error) => {
        this.zone.run(() => {
          console.error('Error loading department details:', error);
          this.loading.department = false;
          this.cdr.detectChanges();
          this.router.navigate(['/e-content']);
        });
      }
    });
  }

  loadEContentDescription(contentId: string): void {
    if (!contentId) {
      console.warn('Content ID is required');
      this.router.navigate(['/e-content']);
      return;
    }

    this.loading.content = true;
    this.cdr.detectChanges();

    this.ContentService.eContentDescription(contentId).subscribe({
      next: (response: any) => {
        this.zone.run(() => {
          this.contentData = response.department_detail;
          this.loading.content = false;
          console.log('E-Content description loaded:', response);

          // Auto-select first faculty if available
          if (this.contentData && this.contentData.length > 0) {
            this.selectFaculty(this.contentData[0]);
          }
          this.cdr.detectChanges();
        });
      },
      error: (error) => {
        this.zone.run(() => {
          console.error('Error loading e-content description:', error);
          this.loading.content = false;
          this.cdr.detectChanges();
          this.router.navigate(['/e-content']);
        });
      }
    });
  }

  // UPDATED: Always navigate to departments (removed department count condition)
  onInstituteClick(institute: any): void {
    const urlPath = this.extractUrlPath(institute.institute_url);
    if (urlPath) {
      // Always navigate to departments page
      this.router.navigate(['/e-content', urlPath]);
    } else {
      console.error('Invalid institute URL:', institute.institute_url);
    }
    this.cdr.detectChanges();
  }

  // Handle department click - show content without changing URL
  onDepartmentClick(department: any): void {
    console.log('Department clicked:', department);

    // Store the department name for the sidebar
    this.currentDepartmentName = department.department_name;

    // Don't navigate, just load content and change view
    this.currentView = 'content';
    this.loadEContentDescription(department.department_id || department.id);
    this.cdr.detectChanges();
  }

  // Navigation methods
  goBackToInstitutes(): void {
    this.router.navigate(['/e-content']);
  }

  goBackToDepartments(): void {
    // Don't navigate, just change view back to departments
    this.currentView = 'departments';
    this.contentData = null;
    this.selectedFaculty = null;
    this.currentVideo = '';
    this.currentVideoTitle = '';
    this.currentDepartmentName = ''; // Clear department name when going back
    this.cdr.detectChanges();
  }

  // Reset to institutes view
  resetToInstitutes(): void {
    this.departmentData = null;
    this.contentData = null;
    this.currentInstituteId = '';
    this.currentContentId = '';
    this.currentInstitute = null;
    this.currentUrlPath = '';
    this.currentDepartmentName = ''; // Clear department name on reset

    // Reset content view specific properties
    this.selectedFaculty = null;
    this.currentVideo = '';
    this.currentVideoTitle = '';
    this.cdr.detectChanges();
  }

  // Helper methods
  getDepartmentCount(institute: any): number {
    return parseInt(institute.department_count) || 0;
  }

  hasSingleDepartment(institute: any): boolean {
    return this.getDepartmentCount(institute) <= 1;
  }

  // View state getters
  get isInstitutesView(): boolean {
    return this.currentView === 'institutes';
  }

  get isDepartmentsView(): boolean {
    return this.currentView === 'departments';
  }

  get isContentView(): boolean {
    return this.currentView === 'content';
  }

  // Check if any request is loading
  get isAnyLoading(): boolean {
    return Object.values(this.loading).some(status => status);
  }

  // Get institute URL for external navigation (optional)
  openInstituteUrl(institute: any): void {
    if (institute.institute_url) {
      window.open(institute.institute_url, '_blank');
    }
  }

  // ============================================
  // Content View Methods
  // ============================================

  // Faculty selection method
  selectFaculty(faculty: any): void {
    this.selectedFaculty = faculty;
    console.log('Selected faculty:', faculty);

    // Auto-select first video if available
    if (faculty.video_content_url && faculty.video_content_url.length > 0) {
      console.log('Faculty has', faculty.video_content_url.length, 'videos');
    }
    this.cdr.detectChanges();
  }

  // Play video method
  playVideo(videoUrl: string, index: number): void {
    this.currentVideo = videoUrl;
    this.currentVideoTitle = this.selectedFaculty?.video_content_topic_name[index] || 'Video Content';
    console.log('Playing video:', videoUrl);
    this.cdr.detectChanges();
  }

  // Close video modal
  closeVideo(): void {
    this.currentVideo = '';
    this.currentVideoTitle = '';
    this.cdr.detectChanges();
  }

  // Download video method
  downloadVideo(videoUrl: string): void {
    if (videoUrl) {
      const link = document.createElement('a');
      link.href = videoUrl;
      link.download = this.extractFileName(videoUrl);
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  // Extract filename from URL
  private extractFileName(url: string): string {
    try {
      const urlParts = url.split('/');
      const fileName = urlParts[urlParts.length - 1];
      return fileName || 'video.mp4';
    } catch (error) {
      return 'video.mp4';
    }
  }

  // Method to get faculty count
  getFacultyCount(): number {
    return this.contentData ? this.contentData.length : 0;
  }

  // Method to get total video count
  getTotalVideoCount(): number {
    if (!this.contentData) return 0;

    return this.contentData.reduce((total: number, faculty: any) => {
      return total + (faculty.video_content_url ? faculty.video_content_url.length : 0);
    }, 0);
  }

  // Method to get video thumbnail
  getVideoThumbnail(videoUrl: string): string {
    return 'https://www.mmumullana.org/wp-content/uploads/2020/03/banner-min.jpg';
  }

  // Method to format video duration
  formatDuration(seconds: number): string {
    if (!seconds) return '';

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  // Add keyboard support for video modal
  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.currentVideo) {
      this.closeVideo();
    }
  }

  // Method to handle video error
  onVideoError(event: any): void {
    console.error('Video playback error:', event);
    alert('Sorry, this video cannot be played. Please try again later.');
    this.closeVideo();
  }

  // Method to share video
  shareVideo(videoUrl: string, title: string): void {
    if (navigator.share) {
      navigator.share({
        title: title,
        text: `Check out this video: ${title}`,
        url: videoUrl
      }).catch(console.error);
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(videoUrl).then(() => {
        alert('Video URL copied to clipboard!');
      }).catch(() => {
        console.error('Could not copy video URL');
      });
    }
  }
}
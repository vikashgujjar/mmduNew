import { Component, OnInit, ViewChild, ViewContainerRef, ChangeDetectionStrategy, ChangeDetectorRef, Inject, PLATFORM_ID, ExperimentalPendingTasks } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ServiceHeaderService } from 'src/app/service/service-header.service';
import { ActivatedRoute } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { environment } from 'src/environments/environment';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LoadingComponent } from 'src/app/loading/loading.component';
import { SeoService } from 'src/app/service/seo.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit {
  pageData: any[] = [];
  url1: any;
  url2: any;
  url3: any;
  url = environment.base_url;
  page: any;
  innerWidth: any;
  private isServerDomCleared = false;

  @ViewChild('placeholder', { read: ViewContainerRef, static: true })
  public placeholder!: ViewContainerRef;

  /**
   * Map of backend component_type string -> lazy loader
   * Add additional entries here if your backend returns more keys.
   *
   * NOTE: keys intentionally match the strings you used previously.
   */
  comp: Record<string, () => Promise<any>> = {
    "MetatagComponent": () => import('src/app/metatag/metatag.component').then(m => m.MetatagComponent),
    "HeaderComponent": () => import('src/app/sharedcomponent/header/header.component').then(m => m.HeaderComponent),
    "SliderComponent": () => import('src/app/homecomponent/slider/slider.component').then(m => m.SliderComponent),
    "Card1Component": () => import('src/app/homecomponent/card1/card1.component').then(m => m.Card1Component),
    "StudentGalleryComponent": () => import('src/app/homecomponent/student-gallery/student-gallery.component').then(m => m.StudentGalleryComponent),
    "TestimonialComponent": () => import('src/app/homecomponent/testimonial/testimonial.component').then(m => m.TestimonialComponent),
    "MapFormComponent": () => import('src/app/homecomponent/map-form/map-form.component').then(m => m.MapFormComponent),
    "FooterComponent": () => import('src/app/sharedcomponent/footer/footer.component').then(m => m.FooterComponent),
    "NewsEventComponent": () => import('src/app/homecomponent/news-event/news-event.component').then(m => m.NewsEventComponent),
    "ServiceSectionComponent": () => import('src/app/homecomponent/service-section/service-section.component').then(m => m.ServiceSectionComponent),
    "StickysocialbarComponent": () => import('src/app/stickysocialbar/stickysocialbar.component').then(m => m.StickysocialbarComponent),
    // Note: backend key contains a leading space in your original map — preserved here
    " StickyadmissionenquiryComponent": () => import('src/app/stickyadmissionenquiry/stickyadmissionenquiry.component').then(m => m.StickyadmissionenquiryComponent),
    "ParallaxComponent": () => import('src/app/parallax/parallax.component').then(m => m.ParallaxComponent),
    "ChatbotComponent": () => import('src/app/chatbot/chatbot.component').then(m => m.ChatbotComponent),
    "Header1Component": () => import('src/app/header1/header1.component').then(m => m.Header1Component),
    "ChancellorComponent": () => import('src/app/chancellor/chancellor.component').then(m => m.ChancellorComponent),
    "NavmarqueComponent": () => import('src/app/navmarque/navmarque.component').then(m => m.NavmarqueComponent),
    "AboutComponent": () => import('src/app/about/about.component').then(m => m.AboutComponent),
    "FacilitiesComponent": () => import('src/app/facilities/facilities.component').then(m => m.FacilitiesComponent),
    "MmudepartmentComponent": () => import('src/app/mmudepartment/mmudepartment.component').then(m => m.MmudepartmentComponent),
    "Testimonial2Component": () => import('src/app/testimonial2/testimonial2.component').then(m => m.Testimonial2Component),
    "Header3Component": () => import('src/app/header3/header3.component').then(m => m.Header3Component),
    "Header4Component": () => import('src/app/header4/header4.component').then(m => m.Header4Component),
    "NavbarComponent": () => import('src/app/navbar/navbar.component').then(m => m.NavbarComponent),
    "OffcanvasComponent": () => import('src/app/offcanvas/offcanvas.component').then(m => m.OffcanvasComponent),
    "TestComponent": () => import('src/app/test/test.component').then(m => m.TestComponent),
    "InstheaderComponent": () => import('src/app/instheader/instheader.component').then(m => m.InstheaderComponent),
    "DivyangComponent": () => import('src/app/divyang/divyang.component').then(m => m.DivyangComponent),
    "InternalpageheaderComponent": () => import('src/app/internalpageheader/internalpageheader.component').then(m => m.InternalpageheaderComponent),
    "Internalpageheader2Component": () => import('src/app/internalpageheader2/internalpageheader2.component').then(m => m.Internalpageheader2Component),
    "Internalpageheader3Component": () => import('src/app/internalpageheader3/internalpageheader3.component').then(m => m.Internalpageheader3Component),
    "OverviewComponent": () => import('src/app/overview/overview.component').then(m => m.OverviewComponent),
    "SpecializationComponent": () => import('src/app/specialization/specialization.component').then(m => m.SpecializationComponent),
    "RankingsComponent": () => import('src/app/rankings/rankings.component').then(m => m.RankingsComponent),
    "ResearchComponent": () => import('src/app/research/research.component').then(m => m.ResearchComponent),
    "RecruitersComponent": () => import('src/app/recruiters/recruiters.component').then(m => m.RecruitersComponent),
    "PLACEMENTComponent": () => import('src/app/placement/placement.component').then(m => m.PLACEMENTComponent),
    "CoursesComponent": () => import('src/app/courses/courses.component').then(m => m.CoursesComponent),
    "FacilitiesdepartmentalComponent": () => import('src/app/facilitiesdepartmental/facilitiesdepartmental.component').then(m => m.FacilitiesdepartmentalComponent),
    "LaboratoriesComponent": () => import('src/app/laboratories/laboratories.component').then(m => m.LaboratoriesComponent),
    "InternalinstsliderComponent": () => import('src/app/internalinstslider/internalinstslider.component').then(m => m.InternalinstsliderComponent),
    "BreadcrumbComponent": () => import('src/app/breadcrumb/breadcrumb.component').then(m => m.BreadcrumbComponent),
    "QuickfactsComponent": () => import('src/app/quickfacts/quickfacts.component').then(m => m.QuickfactsComponent),
    "InnerinstnavbarComponent": () => import('src/app/innerinstnavbar/innerinstnavbar.component').then(m => m.InnerinstnavbarComponent),
    "InstoverviewComponent": () => import('src/app/instoverview/instoverview.component').then(m => m.InstoverviewComponent),
    "InstourdepartmentsComponent": () => import('src/app/instourdepartments/instourdepartments.component').then(m => m.InstourdepartmentsComponent),
    "InternaldeptsliderComponent": () => import('src/app/internaldeptslider/internaldeptslider.component').then(m => m.InternaldeptsliderComponent),
    "DeptbreadcrumbComponent": () => import('src/app/deptbreadcrumb/deptbreadcrumb.component').then(m => m.DeptbreadcrumbComponent),
    "DeptquickfactsComponent": () => import('src/app/deptquickfacts/deptquickfacts.component').then(m => m.DeptquickfactsComponent),
    "DeptinnernavbarComponent": () => import('src/app/deptinnernavbar/deptinnernavbar.component').then(m => m.DeptinnernavbarComponent),
    "InstlistComponent": () => import('src/app/instlist/instlist.component').then(m => m.InstlistComponent),
    "Innerinstnavbar1Component": () => import('src/app/innerinstnavbar1/innerinstnavbar1.component').then(m => m.Innerinstnavbar1Component),
    "Overview1Component": () => import('src/app/overview1/overview1.component').then(m => m.Overview1Component),
    "Quickfacts1Component": () => import('src/app/quickfacts1/quickfacts1.component').then(m => m.Quickfacts1Component),
    "FaqComponent": () => import('src/app/faq/faq.component').then(m => m.FaqComponent),
    "ListwithtabComponent": () => import('src/app/listwithtab/listwithtab.component').then(m => m.ListwithtabComponent),
    "ParatablelistComponent": () => import('src/app/paratablelist/paratablelist.component').then(m => m.ParatablelistComponent),
    "TablewithtitleComponent": () => import('src/app/tablewithtitle/tablewithtitle.component').then(m => m.TablewithtitleComponent),
    "TableComponent": () => import('src/app/table/table.component').then(m => m.TableComponent),
    "Facilities1Component": () => import('src/app/facilities1/facilities1.component').then(m => m.Facilities1Component),
    "ImgwithtextComponent": () => import('src/app/imgwithtext/imgwithtext.component').then(m => m.ImgwithtextComponent),
    "ImgwithtextbuttonComponent": () => import('src/app/imgwithtextbutton/imgwithtextbutton.component').then(m => m.ImgwithtextbuttonComponent),
    "OutcomeobjectivesComponent": () => import('src/app/outcomeobjectives/outcomeobjectives.component').then(m => m.OutcomeobjectivesComponent),
    "CurriculumComponent": () => import('src/app/curriculum/curriculum.component').then(m => m.CurriculumComponent),
    "EligibiltycriteriaComponent": () => import('src/app/eligibiltycriteria/eligibiltycriteria.component').then(m => m.EligibiltycriteriaComponent),
    "PlacementhighlightsComponent": () => import('src/app/placementhighlights/placementhighlights.component').then(m => m.PlacementhighlightsComponent),
    "PlacementsliderComponent": () => import('src/app/placementslider/placementslider.component').then(m => m.PlacementsliderComponent),
    "MilestonesComponent": () => import('src/app/milestones/milestones.component').then(m => m.MilestonesComponent),
    "FeesComponent": () => import('src/app/fees/fees.component').then(m => m.FeesComponent),
    "ScholarshipComponent": () => import('src/app/scholarship/scholarship.component').then(m => m.ScholarshipComponent),
    "SchemecontentComponent": () => import('src/app/schemecontent/schemecontent.component').then(m => m.SchemecontentComponent),
    "PlacementtextComponent": () => import('src/app/placementtext/placementtext.component').then(m => m.PlacementtextComponent),
    "CareerdevelopmentprogramComponent": () => import('src/app/careerdevelopmentprogram/careerdevelopmentprogram.component').then(m => m.CareerdevelopmentprogramComponent),
    "IconwithlistComponent": () => import('src/app/iconwithlist/iconwithlist.component').then(m => m.IconwithlistComponent),
    "RecognitionsandapprovalsComponent": () => import('src/app/recognitionsandapprovals/recognitionsandapprovals.component').then(m => m.RecognitionsandapprovalsComponent),
    "PlacementtestimonialComponent": () => import('src/app/placementtestimonial/placementtestimonial.component').then(m => m.PlacementtestimonialComponent),
    "PlacementchartComponent": () => import('src/app/placementchart/placementchart.component').then(m => m.PlacementchartComponent),
    "ListwithtabnceComponent": () => import('src/app/listwithtabnce/listwithtabnce.component').then(m => m.ListwithtabnceComponent),
    "ListwithtabparComponent": () => import('src/app/listwithtabpar/listwithtabpar.component').then(m => m.ListwithtabparComponent),
    "ActivitymilestoneComponent": () => import('src/app/activitymilestone/activitymilestone.component').then(m => m.ActivitymilestoneComponent),
    "IqacComponent": () => import('src/app/iqac/iqac.component').then(m => m.IqacComponent),
    "MmtotherinstitutionsComponent": () => import('src/app/mmtotherinstitutions/mmtotherinstitutions.component').then(m => m.MmtotherinstitutionsComponent),
    "FounderchancellorComponent": () => import('src/app/founderchancellor/founderchancellor.component').then(m => m.FounderchancellorComponent),
    "CampusfacilitiesComponent": () => import('src/app/campusfacilities/campusfacilities.component').then(m => m.CampusfacilitiesComponent),
    "EventsandfestsComponent": () => import('src/app/eventsandfests/eventsandfests.component').then(m => m.EventsandfestsComponent),
    "TheliteraryclubComponent": () => import('src/app/theliteraryclub/theliteraryclub.component').then(m => m.TheliteraryclubComponent),
    "InstitutesocialresponsibilityComponent": () => import('src/app/institutesocialresponsibility/institutesocialresponsibility.component').then(m => m.InstitutesocialresponsibilityComponent),
    "Institutesocialresponsibility2Component": () => import('src/app/institutesocialresponsibility2/institutesocialresponsibility2.component').then(m => m.Institutesocialresponsibility2Component),
    "UgpgcourselistComponent": () => import('src/app/ugpgcourselist/ugpgcourselist.component').then(m => m.UgpgcourselistComponent),
    "OverviewnewComponent": () => import('src/app/overviewnew/overviewnew.component').then(m => m.OverviewnewComponent),
    "ResearchconsultancyComponent": () => import('src/app/researchconsultancy/researchconsultancy.component').then(m => m.ResearchconsultancyComponent),
    "ConsultancytextComponent": () => import('src/app/consultancytext/consultancytext.component').then(m => m.ConsultancytextComponent),
    "Page404Component": () => import('src/app/page404/page404.component').then(m => m.Page404Component),
    "CitationoffacultyComponent": () => import('src/app/citationoffaculty/citationoffaculty.component').then(m => m.CitationoffacultyComponent),
    "PhysioimageComponent": () => import('src/app/physioimage/physioimage.component').then(m => m.PhysioimageComponent),
    "MmdujournalsComponent": () => import('src/app/mmdujournals/mmdujournals.component').then(m => m.MmdujournalsComponent),
    "FundedresearchconsultancyComponent": () => import('src/app/fundedresearchconsultancy/fundedresearchconsultancy.component').then(m => m.FundedresearchconsultancyComponent),
    "NearesttouristsightComponent": () => import('src/app/nearesttouristsight/nearesttouristsight.component').then(m => m.NearesttouristsightComponent),
    "TextsliderComponent": () => import('src/app/textslider/textslider.component').then(m => m.TextsliderComponent),
    "ConvocationTabsComponent": () => import('src/app/convocation-tabs/convocation-tabs.component').then(m => m.ConvocationTabsComponent),
    "UniquepedagogyComponent": () => import('src/app/uniquepedagogy/uniquepedagogy.component').then(m => m.UniquepedagogyComponent),
    "CentreofexcellenceComponent": () => import('src/app/centreofexcellence/centreofexcellence.component').then(m => m.CentreofexcellenceComponent),
    "UniquemmdutextComponent": () => import('src/app/uniquemmdutext/uniquemmdutext.component').then(m => m.UniquemmdutextComponent),
    "UniquecampusbusinessComponent": () => import('src/app/uniquecampusbusiness/uniquecampusbusiness.component').then(m => m.UniquecampusbusinessComponent),
    "IndianstudenttextComponent": () => import('src/app/indianstudenttext/indianstudenttext.component').then(m => m.IndianstudenttextComponent),
    "AdmissionofficesComponent": () => import('src/app/admissionoffices/admissionoffices.component').then(m => m.AdmissionofficesComponent),
    "BankdetailsComponent": () => import('src/app/bankdetails/bankdetails.component').then(m => m.BankdetailsComponent),
    "FeestructureComponent": () => import('src/app/feestructure/feestructure.component').then(m => m.FeestructureComponent),
    "ScriptschemaComponent": () => import('src/app/scriptschema/scriptschema.component').then(m => m.ScriptschemaComponent),
    "CanonicalComponent": () => import('src/app/canonical/canonical.component').then(m => m.CanonicalComponent),
    "MmduMapComponent": () => import('src/app/mmdu-map/mmdu-map.component').then(m => m.MmduMapComponent),
    "EContentBlockComponent": () => import('src/app/e-content-block/e-content-block.component').then(m => m.EContentBlockComponent),
    "EventSComponent": () => import('src/app/event-s/event-s.component').then(m => m.EventSComponent),
    "EventcategoryComponent": () => import('src/app/eventcategory/eventcategory.component').then(m => m.EventcategoryComponent),
    "IframeComponent": () => import('src/app/iframe/iframe.component').then(m => m.IframeComponent),
    // Backend key used 'CamputInvite' earlier - preserve it
    "CamputInvite": () => import('src/app/campus-invite/campus-invite.component').then(m => m.CampusInviteComponent),
    "LeaderProfileComponent": () => import('src/app/leader-profile/leader-profile.component').then(m => m.LeaderProfileComponent),
    "LibraryGalleryComponent": () => import('src/app/library-gallery/library-gallery.component').then(m => m.LibraryGalleryComponent),
    "innovationCenter": () => import('src/app/innovation-center/innovation-center.component').then(m => m.InnovationCenterComponent),
    "BannerWithText": () => import('src/app/banner-with-text/banner-with-text.component').then(m => m.BannerWithTextComponent),
    "disCloserCards": () => import('src/app/dis-closer-cards/dis-closer-cards.component').then(m => m.DisCloserCardsComponent),
    "carreFormComponent": () => import('src/app/carre-form/carre-form.component').then(m => m.CarreFormComponent),
    "homeRanking": () => import('src/app/new-home/new-home.component').then(m => m.NewHomeComponent),
    "placeMentHighlights": () => import('src/app/homecomponent/placement-highlights/placement-highlights.component').then(m => m.PlacementHighlightsComponent),
    "WelcomeModal": () => import('src/app/welcome-modal/welcome-modal.component').then(m => m.WelcomeModalComponent),
    "AppEnquiryPanelComponent": () => import('src/app/app-enquiry-panel/app-enquiry-panel.component').then(m => m.AppEnquiryPanelComponent),
    "AdmissionModule": () => import('src/app/dmission-module/dmission-module.component').then(m => m.DmissionModuleComponent),
    "ExamDateSheetRow": () => import('src/app/datesheet/datesheet.component').then(m => m.DatesheetComponent),
  };

  constructor(
    private http: HttpClient,
    private serviceHeaderservice: ServiceHeaderService,
    private param: ActivatedRoute,
    private titleService: Title,
    public meta: Meta,
    private cdr: ChangeDetectorRef,
    private seo: SeoService,
    private pendingTasks: ExperimentalPendingTasks,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  private isFirstNavigation = true;

  ngOnInit(): void {
    // 1. Check for resolved data (Initial load)
    const resolvedData = this.param.snapshot.data['pageData'];
    if (resolvedData) {
      this.updatePageData(resolvedData);
    }

    // 2. Subscribe to paramMap to handle navigation between pages
    this.param.paramMap.subscribe(params => {
      const page = params.get('page');
      const v1 = params.get('v1');
      const v2 = params.get('v2');
      const v3 = params.get('v3');

      this.page = page;
      this.url1 = page;
      this.url2 = v1;
      this.url3 = v2;

      // Skip API call only if it's the very first navigation AND we already have resolved data
      if (this.isFirstNavigation && resolvedData) {
        this.isFirstNavigation = false;
        return;
      }

      // Subsequent navigations or if no resolved data exists
      this.serviceHeaderservice.getPageData(page, v1, v2, v3).subscribe({
        next: (data: any) => this.updatePageData(data),
        error: (err) => console.error('getPageData error', err)
      });

      this.isFirstNavigation = false;
    });
  }


  private updatePageData(data: any) {
    const newData = Array.isArray(data) ? data : [data];

    // Compare with current data to avoid unnecessary re-renders
    const currentDataStr = JSON.stringify(this.pageData);
    const newDataStr = JSON.stringify(newData);

    if (newDataStr !== currentDataStr) {
      console.log('Data updated, publishing components');
      this.pageData = newData;
      this.updateCanonical();
      this.pagepublish().catch(err => console.error('Update pagepublish error', err));
      this.cdr.markForCheck();
    }
  }


  /**
   * Self-referencing canonical for every page, built from the route params.
   * A CanonicalComponent in the page data overrides it once created.
   * 404 pages get no canonical.
   */
  private updateCanonical() {
    const is404 = this.pageData.some(vl => (vl?.component_type || '').toString().trim() === 'Page404Component');
    if (is404) {
      this.seo.removeCanonical();
      return;
    }
    const p = this.param.snapshot.paramMap;
    this.seo.setCanonical(this.seo.canonicalFor([p.get('page'), p.get('v1'), p.get('v2'), p.get('v3')]));
  }

  private publishVersion = 0;

  /**
   * Dynamically create components (lazy loaded) based on pageData
   * Optimized with IntersectionObserver for View-Driven Loading (Reduces TBT)
   */
  async pagepublish() {
    const currentVersion = ++this.publishVersion;
    this.placeholder.clear();

    if (!isPlatformBrowser(this.platformId)) {
      // Server-side: render each component synchronously.
      // The pending task keeps SSR/prerender from serializing the page until
      // every lazy import() has resolved — zone.js does not track them.
      // Wrap in try/catch — Angular may destroy the injector (NG0205) before
      // all async imports resolve; stop gracefully instead of crashing.
      const removeTask = this.pendingTasks.add();
      try {
        for (const vl of this.pageData) {
          const key = (vl.component_type || '').toString().trim();
          const loader = key ? this.comp[key] : null;
          if (loader) {
            try {
              const compClass = await loader();
              const compRef: any = this.placeholder.createComponent(compClass);
              if (compRef?.instance) compRef.instance.componentData = vl;
            } catch (e: any) {
              // NG0205: injector destroyed mid-render — stop cleanly
              if (e?.code === 205) return;
            }
          }
        }
      } finally {
        removeTask();
      }
      return;
    }

    // Client-side: Parallel Bundle Download with strictly sequential instantiation
    // Start all downloads in parallel to avoid critical request chains or latency
    const downloads: any[] = [];
    for (const vl of this.pageData) {
      vl.url = this.url;
      const key = (vl.component_type || '').toString().trim();
      const loader = key ? this.comp[key] : null;
      if (loader) {
        downloads.push({
          vl,
          key,
          promise: loader()
        });
      }
    }

    // If no downloads, clear any stray server-rendered DOM elements
    if (downloads.length === 0 && !this.isServerDomCleared) {
      this.isServerDomCleared = true;
      const container = document.querySelector('.dynamic-sections');
      if (container) {
        Array.from(container.children).forEach(el => el.remove());
      }
    }

    // Instantiate sequentially to guarantee correct visual ordering
    let cleared = false;
    for (let i = 0; i < downloads.length; i++) {
      const item = downloads[i];
      try {
        const compClass = await item.promise;
        if (currentVersion !== this.publishVersion) return;

        // Clear server-rendered dynamic components from the DOM just before instantiating the first client component.
        // This ensures zero visual flicker or layout shift while bundles are downloading over the network.
        if (!cleared && !this.isServerDomCleared) {
          this.isServerDomCleared = true;
          cleared = true;
          const container = document.querySelector('.dynamic-sections');
          if (container) {
            Array.from(container.children).forEach(el => el.remove());
          }
        }

        // Yield main thread for below-the-fold components to reduce TBT.
        // scheduler.yield() resumes as soon as the browser is free (no fixed 50ms wait).
        if (i >= 3) {
          await this.yieldToMain();
          if (currentVersion !== this.publishVersion) return;
        }

        const compRef: any = this.placeholder.createComponent(compClass);
        if (compRef?.instance) {
          compRef.instance.componentData = item.vl;
          
          // Ensure component change detection runs immediately
          if (compRef.instance.cdr) {
            compRef.instance.cdr.detectChanges();
          }
          compRef.changeDetectorRef.detectChanges();
        }
        this.cdr.detectChanges();
      } catch (err) {
        console.error(`Error loading component ${item.key} at index ${i}`, err);
      }
    }
  }


  // keep the same signature - set document title safely
  title(title: any) {
    try {
      this.titleService.setTitle(title?.toString() || '');
    } catch (e) {
      console.warn('Unable to set title', e);
    }
  }


  private yieldToMain(): Promise<void> {
    if (typeof (globalThis as any).scheduler?.yield === 'function') {
      return (globalThis as any).scheduler.yield();
    }
    return new Promise(resolve => setTimeout(resolve, 0));
  }

  ngAfterViewInit(): void { }
}

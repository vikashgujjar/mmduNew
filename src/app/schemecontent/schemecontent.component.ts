import { Component, Input, OnInit, OnChanges, SimpleChanges, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-schemecontent',
  templateUrl: './schemecontent.component.html',
  styleUrls: ['./schemecontent.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class SchemecontentComponent implements OnInit, OnChanges {
  @Input() componentData: any = [];

  groupedSchemes: any[] = [];

  ngOnInit(): void {
    this.groupSchemes();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['componentData']) {
      this.groupSchemes();
    }
  }

  groupSchemes(): void {
    const rawSubs = this.componentData?.component_sub ?? [];
    const schemes: any[] = [];
    let currentScheme: any = null;
    let code = 65; // ASCII code for 'A'

    for (const sub of rawSubs) {
      const title = (sub?.component_sub_title ?? '').trim();
      const link = (sub?.component_sub_link ?? '').trim();
      
      const isScheme = title.toLowerCase().includes('scheme') || link.toLowerCase().includes('scheme');
      const isNote = title.toLowerCase().includes('note') || link.toLowerCase().includes('note');
      
      let startsNew = false;
      if (isScheme) {
        if (!currentScheme) {
          startsNew = true;
        } else {
          const currentBase = currentScheme.title.toLowerCase().replace('scheme', '').trim();
          const newBase = title.toLowerCase().replace('scheme', '').trim();
          if (!currentBase.includes(newBase) && !newBase.includes(currentBase)) {
            startsNew = true;
          }
        }
      } else if (isNote) {
        startsNew = true;
      }

      if (startsNew) {
        currentScheme = {
          title: isNote ? title : (sub?.component_sub_title ?? sub?.component_sub_link ?? ''),
          letter: isNote ? null : String.fromCharCode(code++),
          isNote: isNote,
          levels: [],
          seenLevelTitles: new Set<string>()
        };
        schemes.push(currentScheme);
      }

      if (!currentScheme) {
        currentScheme = {
          title: title,
          letter: null,
          isNote: false,
          levels: [],
          seenLevelTitles: new Set<string>()
        };
        schemes.push(currentScheme);
      }

      // Add level1 items of this sub to the current scheme, deduplicating by title
      for (const l1 of sub?.component_level1 ?? []) {
        const l1Title = (l1?.component_level1_title ?? '').trim();
        const normTitle = l1Title.toLowerCase().trim();
        
        if (normTitle === '' || !currentScheme.seenLevelTitles.has(normTitle)) {
          if (normTitle !== '') {
            currentScheme.seenLevelTitles.add(normTitle);
          }
          currentScheme.levels.push(l1);
        }
      }
    }
    this.groupedSchemes = schemes;
  }

  hasL1Content(l1: any): boolean {
    return (l1?.component_level2 ?? []).some((l2: any) => l2?.component_level2_title?.trim())
      || (l1?.component_level2 ?? []).some((l2: any) =>
        (l2?.component_level3 ?? []).some((l3: any) => l3?.component_level4?.length > 0)
      );
  }

  isTableDataL1(l1: any): boolean {
    return (l1?.component_level2 ?? []).some((l2: any) =>
      (l2?.component_level3 ?? []).some((l3: any) => l3?.component_level4?.length > 0)
    );
  }

  getHeaders(l1: any): string[] {
    return (l1?.component_level2?.[0]?.component_level3 ?? [])
      .map((c: any) => (c?.component_level3_title ?? '').trim())
      .filter((t: string) => t);
  }

  getRows(l1: any): { value: string; link: string }[][] {
    return (l1?.component_level2 ?? []).map((l2: any) =>
      (l2?.component_level3 ?? []).map((l3: any) => ({
        value: l3?.component_level4?.[0]?.component_level4_title ?? '',
        link: l3?.component_level4?.[0]?.component_level4_link ?? ''
      }))
    );
  }

  isVoidLink(link: string): boolean {
    if (!link) return true;
    const l = link.toLowerCase();
    return l === '' || l.includes('javascript:void') || l === 'javascript';
  }

  shouldShowL1Header(scheme: any, l1: any): boolean {
    const title = (l1?.component_level1_title ?? '').trim();
    if (!title) return false;
    
    const cleanTitle = title.toLowerCase().replace('scheme', '').trim();
    const cleanSchemeTitle = scheme.title.toLowerCase().replace('scheme', '').trim();
    
    if (cleanTitle === cleanSchemeTitle || cleanSchemeTitle.includes(cleanTitle)) {
      return false;
    }
    
    if (scheme.isNote && cleanTitle === 'notes') {
      return false;
    }
    return true;
  }
}

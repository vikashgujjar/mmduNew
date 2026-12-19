import { Component, Input, OnInit, OnDestroy, Inject } from '@angular/core';
import { Title, Meta, MetaDefinition } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { SchemaService } from '../schema.service';
import { SeoService } from '../service/seo.service';

/**
 * Applies the CMS "SC1" SEO block for a page.
 *
 * Each component_level1 entry is one head tag; its component_level2 items are
 * attribute/value pairs (component_level2_title = attribute, first
 * component_level3_title = value):
 *
 *   title   -> <title>value</title>
 *   meta    -> { name|property|http-equiv|itemprop, content }  => <meta ...>
 *   meta    -> { rel, href }                                    => <link ...>  (rel=canonical goes through SeoService)
 *   schema  -> JSON-LD string                                   => <script type="application/ld+json">
 *
 * Everything this component adds is removed on destroy, so tags never leak
 * into the next page. HomeComponent clears the old page before creating the
 * new one, so removal always happens before the next page's tags are set.
 */
@Component({
  selector: 'app-metatag',
  template: '',
  standalone: true
})
export class MetatagComponent implements OnInit, OnDestroy {

  @Input() componentData: any = null;

  private static readonly META_KEYS = ['name', 'property', 'http-equiv', 'itemprop'] as const;

  /** Attribute selectors of the <meta> tags set by this instance, e.g. `property="og:image"`. */
  private addedMeta: string[] = [];
  /** Non-canonical <link> elements created by this instance. */
  private addedLinks: HTMLLinkElement[] = [];

  constructor(
    private titleService: Title,
    private meta: Meta,
    private schemaService: SchemaService,
    private seo: SeoService,
    @Inject(DOCUMENT) private doc: Document
  ) { }

  ngOnInit(): void {
    const entries = this.componentData?.component_sub?.[0]?.component_level1;
    if (!Array.isArray(entries)) return;

    for (const entry of entries) {
      try {
        this.apply(entry);
      } catch (e) {
        // One bad CMS row must not stop the remaining tags.
        console.error('MetatagComponent: skipped entry', entry?.component_level1_id, e);
      }
    }
  }

  ngOnDestroy(): void {
    for (const selector of this.addedMeta) this.meta.removeTag(selector);
    for (const link of this.addedLinks) link.remove();
    this.schemaService.removeSchema();
    this.addedMeta = [];
    this.addedLinks = [];
  }

  private apply(entry: any): void {
    const type = this.clean(entry?.component_level1_title).toLowerCase();
    const level2: any[] = Array.isArray(entry?.component_level2) ? entry.component_level2 : [];

    switch (type) {
      case 'title': {
        const title = this.clean(level2[0]?.component_level3?.[0]?.component_level3_title);
        if (title) this.titleService.setTitle(title);
        break;
      }
      case 'meta':
      case 'link': {
        const attrs = this.toAttrs(level2);
        if (attrs['rel']) this.applyLink(attrs);
        else this.applyMeta(attrs);
        break;
      }
      case 'schema': {
        const raw = this.clean(level2[0]?.component_level3?.[0]?.component_level3_title);
        if (!raw) break;
        try {
          this.schemaService.setSchema(JSON.parse(raw));
        } catch (e) {
          console.error('MetatagComponent: invalid JSON-LD schema', e);
        }
        break;
      }
    }
  }

  /** [{title:'property', l3:'og:image'}, {title:'content', l3:'...'}] -> { property: 'og:image', content: '...' } */
  private toAttrs(level2: any[]): Record<string, string> {
    const attrs: Record<string, string> = {};
    for (const item of level2) {
      const key = this.clean(item?.component_level2_title).toLowerCase();
      const value = this.clean(item?.component_level3?.[0]?.component_level3_title);
      if (key && value) attrs[key] = value;
    }
    return attrs;
  }

  private applyMeta(attrs: Record<string, string>): void {
    const keyAttr = MetatagComponent.META_KEYS.find(k => attrs[k]);
    const content = attrs['content'];
    if (!keyAttr || content == null) return;

    const tag: MetaDefinition = { [keyAttr]: attrs[keyAttr], content };
    const selector = `${keyAttr}="${attrs[keyAttr]}"`;
    this.meta.updateTag(tag, selector);
    if (!this.addedMeta.includes(selector)) this.addedMeta.push(selector);
  }

  private applyLink(attrs: Record<string, string>): void {
    const rel = attrs['rel'].toLowerCase();
    const href = attrs['href'];
    if (!href) return;

    if (rel === 'canonical') {
      // HomeComponent resets the canonical on every navigation, so it is not removed here.
      if (/^https?:\/\//i.test(href)) this.seo.setCanonical(href);
      return;
    }

    const link = this.doc.createElement('link');
    for (const [k, v] of Object.entries(attrs)) link.setAttribute(k, v);
    this.doc.head.appendChild(link);
    this.addedLinks.push(link);
  }

  private clean(v: any): string {
    return typeof v === 'string' ? v.trim() : '';
  }
}

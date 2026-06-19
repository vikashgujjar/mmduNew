import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { SchemaService } from '../schema.service';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-metatag',
  template: '',
  standalone: true,
  imports: [CommonModule]
})
export class MetatagComponent implements OnInit, OnDestroy {

  @Input() componentData: any = [];

  constructor(
    private titleService: Title,
    private meta: Meta,
    private schemaService: SchemaService
  ) { }

  ngOnInit(): void {
    if (!this.componentData?.component_sub?.[0]) return;

    this.componentData.component_sub[0].component_level1.forEach((vl: any) => {
      if (vl.component_level1_title === 'title') {
        this.titleService.setTitle(
          vl.component_level2[0].component_level3[0].component_level3_title
        );
      }
      if (vl.component_level1_title === 'meta') {
        if (vl.component_level2[0].component_level2_title === 'name') {
          this.meta.updateTag({
            name: vl.component_level2[0].component_level3[0].component_level3_title,
            content: vl.component_level2[1].component_level3[0].component_level3_title
          });
        }

        if (vl.component_level2[0].component_level2_title === 'property') {
          this.meta.updateTag({
            property: vl.component_level2[0].component_level3[0].component_level3_title,
            content: vl.component_level2[1].component_level3[0].component_level3_title
          });
        }
      }

      if (vl.component_level1_title === 'schema') {
        try {
          const schemaJson = JSON.parse(
            vl.component_level2[0].component_level3[0].component_level3_title
          );
          this.schemaService.setSchema(schemaJson);
        } catch (e) {
          console.error('Invalid JSON-LD schema', e);
        }
      }

    });
  }

  ngOnDestroy(): void {
    this.schemaService.removeSchema();
  }
}

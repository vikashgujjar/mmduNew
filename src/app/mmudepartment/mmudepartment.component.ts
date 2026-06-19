import { Component, Input, OnInit, ViewEncapsulation, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mmudepartment',
  templateUrl: './mmudepartment.component.html',
  styleUrls: ['./mmudepartment.component.css'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class MmudepartmentComponent implements OnInit {
  @Input() public componentData: any = [];
  constructor() { }

  ngOnInit(): void {
  }

}

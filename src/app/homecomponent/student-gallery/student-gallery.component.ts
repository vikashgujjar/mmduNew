import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import * as $ from 'jquery';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-gallery',
  templateUrl: './student-gallery.component.html',
  styleUrls: ['./student-gallery.component.css'],
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class StudentGalleryComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
   
    
  }

}

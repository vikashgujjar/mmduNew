import { Component, Input, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-offcanvas',
  templateUrl: './offcanvas.component.html',
  styleUrls: ['./offcanvas.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class OffcanvasComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {


  }
  }

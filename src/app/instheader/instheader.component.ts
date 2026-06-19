import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-instheader',
  templateUrl: './instheader.component.html',
  styleUrls: ['./instheader.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class InstheaderComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}

import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-iconwithlist',
  templateUrl: './iconwithlist.component.html',
  styleUrls: ['./iconwithlist.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class IconwithlistComponent implements OnInit {

  constructor() { }
  @Input() componentData: any = [];
  ngOnInit(): void {
  }

}

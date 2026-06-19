import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fundedresearchconsultancy',
  templateUrl: './fundedresearchconsultancy.component.html',
  styleUrls: ['./fundedresearchconsultancy.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class FundedresearchconsultancyComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {
  }

}

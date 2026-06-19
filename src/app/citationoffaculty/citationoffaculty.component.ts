import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-citationoffaculty',
  templateUrl: './citationoffaculty.component.html',
  styleUrls: ['./citationoffaculty.component.css']
})
export class CitationoffacultyComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {
  }

}

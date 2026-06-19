import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-recognitionsandapprovals',
  templateUrl: './recognitionsandapprovals.component.html',
  styleUrls: ['./recognitionsandapprovals.component.css']
})
export class RecognitionsandapprovalsComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

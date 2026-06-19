import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-overviewnew',
  templateUrl: './overviewnew.component.html',
  styleUrls: ['./overviewnew.component.css']
})
export class OverviewnewComponent implements OnInit {
  @Input() componentData: any = [];
  @Input() isFirst: boolean = false;
  @Input() isLast: boolean  = false;

  constructor() {}
  ngOnInit(): void {}
}

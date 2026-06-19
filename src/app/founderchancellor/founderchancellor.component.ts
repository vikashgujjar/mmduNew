import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-founderchancellor',
  templateUrl: './founderchancellor.component.html',
  styleUrls: ['./founderchancellor.component.css']
})
export class FounderchancellorComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

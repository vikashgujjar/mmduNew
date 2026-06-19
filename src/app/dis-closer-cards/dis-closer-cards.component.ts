import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-dis-closer-cards',
  templateUrl: './dis-closer-cards.component.html',
  styleUrls: ['./dis-closer-cards.component.css']
})
export class DisCloserCardsComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {
  }

}

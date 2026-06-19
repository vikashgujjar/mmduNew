import { Component, Input, OnInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-canonical',
  templateUrl: './canonical.component.html',
  styleUrls: ['./canonical.component.css']
})
export class CanonicalComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {


    this.canonical();
  }
  canonical() {
console.log()

    var y = document.createElement("link");

    y.setAttribute('rel', 'canonical');
    y.setAttribute('href', this.componentData.component_sub[0].component_level1[0].component_level1_link);
    document.body.appendChild(y);
  }
}

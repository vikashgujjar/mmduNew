import { Component, OnInit } from '@angular/core';
import Snowflakes from 'magic-snowflakes';

@Component({
  selector: 'app-snow-effect',
  templateUrl: './snow-effect.component.html',
  styleUrls: ['./snow-effect.component.css']
})
export class SnowEffectComponent implements OnInit {
  private snowflakes: any;
  constructor() { }
  ngOnInit() {
    this.snowflakes = new Snowflakes({
      color: '#fff',
      count: 100,
      minSize: 10,
      maxSize: 35,
      speed: 2,
      wind: true,
      zIndex: 9999,
      rotation: true,
      autoResize: true
    });

    this.snowflakes.start();
  }

  ngOnDestroy() {
    if (this.snowflakes) {
      this.snowflakes.destroy();
    }
  }

}

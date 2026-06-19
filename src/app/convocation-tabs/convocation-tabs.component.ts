import { CommonModule } from '@angular/common';
import { Component, OnInit, Input } from '@angular/core';
import { SafePipe } from '../safe.pipe';

@Component({
  selector: 'app-convocation-tabs',
  templateUrl: './convocation-tabs.component.html',
  styleUrls: ['./convocation-tabs.component.css'],
  standalone: true,
  imports: [CommonModule, SafePipe]
})
export class ConvocationTabsComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {
    $(document).ready(function () {
      $(function () {
        $(".accordion-item").click(function () {
          $('.accordion-item').removeClass("show");
          $(this).addClass("show");
        });
      });
    });
  }

}

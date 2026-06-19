import { Component, Input, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header3',
  templateUrl: './header3.component.html',
  styleUrls: ['./header3.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class Header3Component implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
    $(document).ready(function($) {
      $(".L1").mouseenter(function() {
          $(".demo").hide();
          var id =(<any>$(this)).attr("id").split('_');
          //alert("#L2"+id[1]);
          $("#L2_"+id[1]).show();
      });
    });
    $( ".cv" ).on( "click", function(event) {
      event.target.classList.toggle("fa-minus");
    });
  }

}

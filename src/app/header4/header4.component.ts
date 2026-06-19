import { Component, Input, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header4',
  templateUrl: './header4.component.html',
  styleUrls: ['./header4.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class Header4Component implements OnInit {

  constructor() { }
  @Input() componentData:any=[];
  ngOnInit(): void {
    $(document).ready(function() {
       $(window).resize(function(){
       if (<any>$(window).width() >= 980){	
         $(".navbar .dropdown-toggle").hover(function () {
              $(this).parent().toggleClass("show");
              $(this).parent().find(".dropdown-menu").toggleClass("show"); 
            });
              $( ".navbar .dropdown-menu" ).mouseleave(function() {
              $(this).removeClass("show");  
           });
        }	
      });  
      
      $(".L2").mouseenter(function() {
        $(".L3").hide();
        var id =(<any>$(this)).attr("id").split('_');
        //alert("#L3"+id[1]);
        $("#L3_"+id[1]).show();
     });
        
     window.onscroll = function() {myFunction()};

      var header = <any>document.getElementById("myHeader");
        var sticky = header.offsetTop;
        
        function myFunction() {
         // var $el = $('.fixedElement'); 
         // var isPositionFixed = ($el.css('position') == 'fixed');
          if (window.pageYOffset >= sticky ) {
            header.classList.add("sticky");
          } else {
            header.classList.remove("sticky");
          }
        }
    });
  }
}

import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listwithtab',
  templateUrl: './listwithtab.component.html',
  styleUrls: ['./listwithtab.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ListwithtabComponent implements OnInit {
  @Input() componentData: any = [];
  constructor() { }

  ngOnInit(): void {
    if (typeof $ !== 'undefined') {
      this.initTabLogic();
    } else {
      const interval = setInterval(() => {
        if (typeof $ !== 'undefined') {
          clearInterval(interval);
          this.initTabLogic();
        }
      }, 100);
    }
  }

  private initTabLogic(): void {
    $(document).ready(function () {
      (<any>$(".academicactivity").click(function () {
        var myId = $(this).attr('id');
        $(".academicactivitydata").removeClass('active');
        $("#" + myId + "data").addClass('active');
        // alert( myId );
      }));


      $(function () {
        $(".academicactivity").click(function () {
          $('.academicactivity').removeClass("active");
          $(this).addClass("active");
        });
      });
    });
  }

}

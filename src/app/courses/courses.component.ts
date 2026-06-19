import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class CoursesComponent implements OnInit {
  @Input() componentData: any = [];

  constructor() { }

  ngOnInit(): void {
    if (typeof $ !== 'undefined') {
      this.initCourseLogic();
    } else {
      const interval = setInterval(() => {
        if (typeof $ !== 'undefined') {
          clearInterval(interval);
          this.initCourseLogic();
        }
      }, 100);
    }
  }

  private initCourseLogic(): void {
    $(document).ready(function () {
      $(function () {
        $(".card").click(function () {
          $('.card').removeClass("active");
          $(this).addClass("active");
        });
      });
    });
  }

}

import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-rankings',
  templateUrl: './rankings.component.html',
  styleUrls: ['./rankings.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class RankingsComponent implements OnInit {
  @Input() componentData: any = [];
  pageUrl: any;
  showLevel3: boolean = false;

  constructor(private router: Router) {
    // console.log(this.router.url);
    this.pageUrl = this.router.url;
  }

  toggleLevel3() {
    this.showLevel3 = !this.showLevel3;
  }

  ngOnInit(): void {
  }

}

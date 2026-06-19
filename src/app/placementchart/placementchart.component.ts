import { Component, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-placementchart',
  templateUrl: './placementchart.component.html',
  styleUrls: ['./placementchart.component.css']
})
export class PlacementchartComponent implements OnInit, AfterViewInit {

  public doughnutChartLabels = ['Q1 Growth', 'Q2 Growth', 'Q3 Growth', 'Q4 Growth'];
  public doughnutChartData   = [80, 83, 94, 87];
  public doughnutChartType   = 'doughnut';

  pageUrl: any;

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.pageUrl = this.router.url;
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    // Chart.js requires a real browser canvas — skip entirely during SSR
    if (!isPlatformBrowser(this.platformId)) return;
    // Defer to next tick so the canvas elements are guaranteed in the DOM
    setTimeout(() => this.initCharts(), 0);
  }

  private initCharts(): void {
    // Dynamic import so Chart.js is never bundled into the SSR bundle
    import('chart.js/auto').then(({ default: Chart }) => {
      this.createChart(Chart, 'DreamChart', 'bar', {
        labels: ['2021', '2022', '2023', '2024', '2025'],
        datasets: [{
          label: 'Dream Package (LPA)',
          data: [18, 18, 21, 12.4, 18],
          backgroundColor: ['rgb(130,67,255)','rgb(75,192,192)','rgb(255,206,86)','rgb(54,162,235)','rgb(255,99,132)'],
          borderColor:     ['rgb(130,67,255)','rgb(75,192,192)','rgb(255,206,86)','rgb(54,162,235)','rgb(255,99,132)'],
          borderWidth: 1
        }]
      }, {
        scales: {
          y: { min: 6, max: 22, ticks: { stepSize: 2 } }
        },
        plugins: { legend: { display: false }, title: { display: false } }
      });

      this.createChart(Chart, 'DreamPieChart', 'pie', {
        labels: ['Management','Engineering','Computer Applications','Nursing','Pharmacy','Hotel Management','Law','Dental'],
        datasets: [{
          backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#FFFF00','#9966FF','#077B8A','#FF6E40'],
          data: [15, 36, 6, 15, 8, 4, 3, 13]
        }]
      }, { responsive: true, maintainAspectRatio: false });

      this.createChart(Chart, 'StudentPlaced', 'bar', {
        labels: ['2021', '2022', '2023', '2024', '2025'],
        datasets: [{
          label: 'Students Placed',
          data: [1247, 1114, 1203, 1358, 1510],
          backgroundColor: ['rgb(255,99,132)','rgb(54,162,235)','rgb(255,206,86)','rgb(75,192,192)','rgb(130,67,255)'],
          borderColor:     ['rgb(255,99,132)','rgb(54,162,235)','rgb(255,206,86)','rgb(75,192,192)','rgb(130,67,255)'],
          borderWidth: 1
        }]
      }, {
        scales: {
          y: { min: 0, max: 1600, ticks: { stepSize: 200 } }
        },
        plugins: { legend: { display: false }, title: { display: false } }
      });

      this.createChart(Chart, 'CompaniesVisited', 'doughnut', {
        labels: ['2021', '2022', '2023', '2024', '2025'],
        datasets: [{
          backgroundColor: ['#FF3D67','#36A2EB','#FFCE56','#4BC0C0','#9966FF'],
          data: [172, 185, 212, 274, 338]
        }]
      }, { responsive: true, maintainAspectRatio: false });
    }).catch(err => console.warn('Chart.js failed to load:', err));
  }

  private createChart(Chart: any, id: string, type: string, data: any, options: any): void {
    const canvas = document.getElementById(id) as HTMLCanvasElement | null;
    if (!canvas) return;
    // Destroy existing chart instance if hot-reloaded
    const existing = (Chart as any).getChart(canvas);
    if (existing) existing.destroy();
    new Chart(canvas, { type, data, options });
  }
}

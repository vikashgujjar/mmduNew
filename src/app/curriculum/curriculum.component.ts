import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-curriculum',
  templateUrl: './curriculum.component.html',
  styleUrls: ['./curriculum.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class CurriculumComponent implements OnInit {
  @Input() componentData:any=[];
  
  activeTabId: string | null = null;
  activeCards: { [key: string]: boolean } = {};

  constructor() { }

  ngOnInit(): void {
  }

  setActiveTab(id: string) {
    this.activeTabId = id;
  }

  isTabActive(id: string, index: number): boolean {
    if (this.activeTabId === null) {
      return index === 0;
    }
    return this.activeTabId === id;
  }

  toggleCard(index: number, parentIndex1: number, parentIndex2: number) {
    const key = `${parentIndex1}-${parentIndex2}-${index}`;
    this.activeCards[key] = !this.activeCards[key];
  }

  isCardActive(index: number, parentIndex1: number, parentIndex2: number): boolean {
    const key = `${parentIndex1}-${parentIndex2}-${index}`;
    return !!this.activeCards[key];
  }
}

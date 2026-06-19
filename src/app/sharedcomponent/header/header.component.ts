import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class HeaderComponent implements OnInit {
  @Input() public componentData: any = [];
  constructor() { 
    
  }

  ngOnInit(): void {
    
      
    
      
  }
}

function headerdata(headerdata: any) {
  throw new Error('Function not implemented.');
}


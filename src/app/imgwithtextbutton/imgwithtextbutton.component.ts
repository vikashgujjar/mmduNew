import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-imgwithtextbutton',
  templateUrl: './imgwithtextbutton.component.html',
  styleUrls: ['./imgwithtextbutton.component.css']
})
export class ImgwithtextbuttonComponent implements OnInit {
  @Input() componentData:any=[];
  constructor() { }

  ngOnInit(): void {
  }

}

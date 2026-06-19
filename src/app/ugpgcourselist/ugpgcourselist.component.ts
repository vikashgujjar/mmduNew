import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-ugpgcourselist',
  templateUrl: './ugpgcourselist.component.html',
  styleUrls: ['./ugpgcourselist.component.css']
})
export class UgpgcourselistComponent implements OnInit {
  @Input() componentData:any=[];

  constructor() { }

  ngOnInit(): void {
    $(document).ready(function () {
      (<any> $( ".btn-curricullam" ).click(function() {
        var myId = $(this).attr('id');
        $(".data-curricullam").removeClass('active');
        // alert( myId );
        if(myId=='all'){
          // alert( myId );
          $("."+myId).addClass('active');
        }else{
          $("#"+myId+"data").addClass('active');
        }
        
        
      }));
    
    
      
    });
  }

}

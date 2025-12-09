import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';

@Component({
  selector: 'app-comp1',
  imports: [],
  templateUrl: './comp1.component.html',
  styleUrl: './comp1.component.css'
})
export class Comp1Component implements OnInit{
  username:string= '' ;

  constructor(private appservice:AppserviceService){
    
  }
    ngOnInit(): void {
      this.appservice.Username.subscribe(res=>
      {
        this.username = res ; 
      });
    }
  Getname(uname:any)
  {
    console.log(uname.value);
    this.appservice.Username.next(uname.value);
    this.username = uname.value;
  }


}

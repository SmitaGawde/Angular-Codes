import { Component, OnInit } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';

@Component({
  selector: 'app-comp2',
  imports: [],
  templateUrl: './comp2.component.html',
  styleUrl: './comp2.component.css'
})
export class Comp2Component implements OnInit {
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

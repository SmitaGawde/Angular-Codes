import { Component, OnDestroy, OnInit } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';
import { Comp1Component } from '../comp1/comp1.component';
import { Comp2Component } from '../comp2/comp2.component';
import { Comp3Component } from '../comp3/comp3.component';

@Component({
  selector: 'app-subject',
  imports: [Comp1Component,Comp2Component,Comp3Component],
  templateUrl: './subject.component.html',
  styleUrl: './subject.component.css'
})
export class SubjectComponent implements OnInit,OnDestroy {
username :string= '' ;
constructor(private appservive:AppserviceService){}

ngOnInit(): void {
  this.appservive.Exlusive.next(true);
  this.appservive.Username.subscribe(res=>
  {
    this.username = res ; 
  }); 
}
ngOnDestroy(): void {
  this.appservive.Exlusive.next(false);
}

}

import { Component, OnInit } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';
import { interval, map, Subscription, tap } from 'rxjs';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-tap',
  imports: [NgStyle],
  templateUrl: './tap.component.html',
  styleUrl: './tap.component.css'
})
export class TapComponent implements OnInit{

  
  clr:string = '' ;
  members= ['Smita','Rajesh','Vedanshi','Chiu','Kreesha','Anika','Priyansh','Avaneesh','Atharv','Shreesha','Saisha'];
  colors=['Red','Green','aliceblue','aqua','indigo','blue','brown','darkviolet','maroon'];
  sub1 : Subscription|null = null;
  sub2 : Subscription|null = null;
  source1 = interval(1000);
  source2 = interval(1000);
  constructor(private appservice:AppserviceService){}
  ngOnInit(): void {
    
    this.sub1 = this.source1.
    pipe(
      tap(tapres=>{
        if (tapres >= 11)
        {
          this.sub1?.unsubscribe();
        }
      }),
      map(data=> this.members[data] )
    )
    .subscribe(res=>
    {
      console.log(res);
      this.appservice.print(res,"Container1")
    });

    this.sub2 = this.source2.
    pipe(
      tap(tapres1=>{
        if (tapres1 >= 9)
        {
          this.sub2?.unsubscribe();
        }
      }),
      map(data=> this.colors[data] )
    )
    .subscribe(res=>
    {
      console.log(res);
      this.clr = res;
      this.appservice.print(res,"Container2")
    });

  }

}

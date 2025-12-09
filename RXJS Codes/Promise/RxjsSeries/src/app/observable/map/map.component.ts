import { Component, OnInit } from '@angular/core';
import { from, interval, map, Subscription } from 'rxjs';
import { AppserviceService } from '../../Services/appservice.service';


@Component({
  selector: 'app-map',
  imports: [],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css'
})
export class MapComponent implements OnInit {


sub1:Subscription|null = null;
sub2:Subscription|null = null;
sub3:Subscription|null = null;

members = from([
  {id:1,name:'Smita',age:41},
  {id:2,name:'Rajesh',age:46},
  {id:3,name:'Vedanshi',age:3.5},
  {id:4,name:'Avaneesh',age:14},
  {id:5,name:'Atharv',age:4},
]);

constructor(private appservice:AppserviceService){}
ngOnInit(): void {
  const broadcastService = interval(1000);
  this.sub1 = broadcastService.pipe(map(data=> 'Vedio ' + data)).subscribe(res=>
  {
    // console.log(res);
    this.appservice.print(res,"Container1");
  }
  )

  setTimeout(() => {
    this.sub1?.unsubscribe();
  }, 10000);



  this.sub2 = broadcastService.pipe(map(data=> 'Vedio ' + (data * 10) )).subscribe(res=>
  {
    // console.log(res);
    this.appservice.print(res,"Container2");
  }
  )

  setTimeout(() => {
    this.sub2?.unsubscribe();
  }, 10000);

  this.sub3 = this.members.pipe(map(data=>  (data.name ) )).subscribe(res=>
  {
    // console.log(res);
    this.appservice.print(res,"Container3");
  }
  )

  setTimeout(() => {
    this.sub3?.unsubscribe();
  }, 10000);

}



}

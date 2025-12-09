import { Component, OnInit } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';
import { filter, from, map, pluck } from 'rxjs';

@Component({
  selector: 'app-filter',
  imports: [],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css'
})
export class FilterComponen implements OnInit {

  members = from( [
    {id:1,name:"Smita",gender:"Female"},
    {id:2,name:"Rajesh",gender:"Male"},
    {id:3,name:"Vedanshi",gender:"Female"},
    {id:4,name:"Kreesha",gender:"Female"},
    {id:5,name:"Priyansh",gender:"Male"},
    {id:6,name:"Atharv",gender:"Male"},
    {id:7,name:"Avaneesh",gender:"Male"},
    {id:8,name:"Shreesha",gender:"Female"},
    {id:9,name:"Saisha",gender:"Female"},
  ]);

  constructor(private appservice:AppserviceService){}

  ngOnInit(): void {
     this.members.pipe(filter(data=> data.name.length > 5),pluck('name')).subscribe(res=>{
      this.appservice.print(res,"Container1");
     })
    this.members.pipe(filter(data=> data.gender =='Female'),pluck('name')).subscribe(res=>{
      this.appservice.print(res,"Container2");
     })
    this.members.pipe(filter(data=> data.id > 5),pluck('name')).subscribe(res=>{
      this.appservice.print(res,"Container3");
     })
  }

}

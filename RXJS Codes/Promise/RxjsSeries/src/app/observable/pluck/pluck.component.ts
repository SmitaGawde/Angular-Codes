import { Component, OnInit } from '@angular/core';
import { from, pluck } from 'rxjs';
import { AppserviceService } from '../../Services/appservice.service';

@Component({
  selector: 'app-pluck',
  imports: [],
  templateUrl: './pluck.component.html',
  styleUrl: './pluck.component.css'
})
export class PluckComponent implements OnInit {

  constructor(private appservice:AppserviceService){}
  members = from([
  {id:1,name:"Smita",age:41,
    job:{
      title :"Software Developer",
      exp:"18 years"
    }
  },
  {id:2,name:"Rajesh",age:45,
    job:{
      title :"Mechanical engg",
      exp:"20 years"
    }
  },
  {id:3,name:"Vedanshi",age:3.5,
    job:{
      title :"KG",
      exp:"0 years"
    }
  }
]);

ngOnInit(): void {

  this.members.pipe(pluck('name')).subscribe(res=>{
    console.log(res);
    this.appservice.print (res,"Container1");
  });

  this.members.pipe(pluck('job','title')).subscribe(res=>{
    console.log(res);
    this.appservice.print (res,"Container2");
  });
}


// end of class
}

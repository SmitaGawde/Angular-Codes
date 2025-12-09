import { Component, OnInit } from '@angular/core';
import { table } from 'console';
import { from, interval, of, take, toArray } from 'rxjs';

@Component({
  selector: 'app-toarray',
  imports: [],
  templateUrl: './toarray.component.html',
  styleUrl: './toarray.component.css'
})
export class ToarrayComponent implements OnInit {


  arr1 :any ;
  objarr1 = interval(1000);
  arr2 :any ;
  source1 = of('Vedanshi','Smita','Rajesh','Gawde')
  usersarr:any ; 
  users = [
    {
      name:"Smita",
      age:41,
      email:"smita@gmail.com"
    },
      {
      name:"Rajesh",
      age:45,
      email:"Rajesh@gmail.com"
    },
    {
      name:"Vedanshi",
      age:3.5,
      email:"Vedanshi@gmail.com"
    },
  ]

  source3 = from(this.users);

// 
  ngOnInit(): void {
    this.objarr1.pipe(take(5),toArray()).subscribe ( res => 
    {
      console.log(res);
      this.arr1 = res;
    });
    this.source1.pipe(toArray()).subscribe ( res1 => 
    {
      console.log(res1);
      this.arr2 = res1;
    });

    this.source3.pipe(toArray()).subscribe ( res2 => 
    {
      console.log(res2);
      this.usersarr = res2;
    });
  }



}

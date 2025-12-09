import { Component, OnInit } from '@angular/core';
import { from, of } from 'rxjs';
import { AppserviceService } from '../../Services/appservice.service';

@Component({
  selector: 'app-offrom',
  imports: [],
  templateUrl: './offrom.component.html',
  styleUrl: './offrom.component.css'
})
export class OffromComponent implements OnInit {

  constructor( private appservice:AppserviceService){}

  // of eg
  obj1 = of(1,2,3);
  obj2 = {name: 'Smita',
        age : 25,
        email:"smita@gmail.com"}
  obj3 = of(this.obj2);
  obj4 :any  ;

  // from eg
  arr = [1,2,3,4,5,6,7]
  objfrm1 = from(this.arr);
  promis =new  Promise( (resolve,reject) => 
    {
      resolve("Resolved");
    });
  objfrm2 = from(this.promis);

  str1 = "Hello Worold"
  objfrm3 = from (this.str1);

  ngOnInit(): void {
    
    // of eg
    this.obj1.subscribe(res => {
      // console.log(res)    
      this.appservice.print ( res.toString() ,"container1")      
    });
    this.obj3.subscribe(res1 => {
        // console.log(res1)
        this.obj4 =  res1
    });

    // from eg 
    // array
    this.objfrm1.subscribe(res3 => 
      {
        this.appservice.print (res3.toString() ,"container3");
          // console.log (res3);
      }
    )

    // promise
    this.objfrm2.subscribe(res4 => 
    {
      this.appservice.print (res4!.toString() ,"container4")
    }
    )

    // string 
    this.objfrm3.subscribe(res5 => 
    {
      this.appservice.print (res5!.toString() ,"container5")
    }
    )

  }
}

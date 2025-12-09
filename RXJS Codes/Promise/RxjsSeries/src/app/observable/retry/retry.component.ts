import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

import { delay, map, Observable, retry, retryWhen, scan } from 'rxjs';

import { AppserviceService } from '../../Services/appservice.service.js';
import { Product } from '../Interface/Products.js';
import { Console } from 'node:console';
import { NgIf, NgStyle } from '@angular/common';

@Component({
  selector: 'app-retry',
  imports: [NgIf,NgStyle],
  templateUrl: './retry.component.html',
  styleUrl: './retry.component.css'
})
export class RetryComponent  {
productData:Product[]=[];
constructor(private appservice:AppserviceService){}
Fetching:boolean = false; 
status :string="";
getData() 
{
  this.Fetching =true; 
  this.appservice.getdata().
  pipe(
    // retry(5)
    retryWhen(error=>
      error.pipe(
        scan((i,err)=>
        {
          this.Fetching =true; 
          this.status = "Data Fetching attempt " + (i + 1) ;
          console.log(i);
          
          if (i>= 5 ) throw err;
          return i + 1 ;
        },0),
         delay(500) 
        )
      )
    )
  .subscribe((data:any)=>
  {
    this.Fetching =true; 
    this.status = "Data Fetching.....";
    this.productData= data.products;
    console.log(this.productData);
    this.Fetching =false; 
    this.status = "Data Fetched";
  },(err:any) => {
    console.log(err);
    this.Fetching =false; 
    this.status = "Data Fetching Error";
  });
}


}

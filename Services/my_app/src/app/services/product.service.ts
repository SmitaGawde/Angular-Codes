import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() {
    console.log("Product services");
   }

   getProductData()
   {
    return[
      {name:'mobile',brand:'Apple',price:100000},
      {name:'TV',brand:'Sony',price:200000},
      {name:'Fridge',brand:'Samsung',price:50000},
      {name:'Washing Machine',brand:'Wirlpool',price:26000},
      {name:'Laptop',brand:'Dell',price:250000}
    ]
   }
}

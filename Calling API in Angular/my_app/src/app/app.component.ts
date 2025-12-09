import { Component } from '@angular/core';

import { ProductsService } from './services/products.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [NgFor],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  productData:any ;
  constructor (private productservice:ProductsService)
  {
    
  }
  ngOnInit () 
  {
    this.productservice.getproductData().subscribe((data:any)=>
    {
      this.productData= data.products
      // console.log(data.products);
    }
    );
  }


}

import { Component } from '@angular/core';

import { ProductService } from './services/product.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [NgFor],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  productdata:{
    name: string;
    brand: string;
    price: number;
  }[]|undefined;
  title = 'my_app';
  constructor(private productService:ProductService)
  {

  }
  getproductdata()
  {
    this.productdata = this.productService.getProductData();
    console.log(this.productdata);
  }
}

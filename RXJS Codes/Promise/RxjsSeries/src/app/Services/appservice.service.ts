import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AsyncSubject, BehaviorSubject, Observable, ReplaySubject, Subject } from 'rxjs';
import { Product } from '../observable/Interface/Products.js';

@Injectable({
  providedIn: 'root'
})
export class AppserviceService {

  vedio = new ReplaySubject<string>(3);
  Exlusive = new Subject<boolean>();
  Username = new BehaviorSubject<string>('Smita')
  AsyncVedio = new AsyncSubject();
  constructor(private http:HttpClient) { }

  print(countval:any , parentid:string)
  {
    var el = document.createElement('li');
    var childel =  document.getElementById(parentid)?.appendChild(el);
    childel!.innerText =countval;
  }
  url = 'https://dummyjson.com/products';
  getdata () :Observable<Product[]>
  { 
    return this.http.get<Product[]>(this.url);
  }
}

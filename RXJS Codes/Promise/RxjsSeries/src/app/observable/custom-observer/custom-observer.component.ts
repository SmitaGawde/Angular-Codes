import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { AppserviceService } from '../../Services/appservice.service';
import { error } from 'console';
import { NgClass } from '@angular/common';


@Component({
  selector: 'app-custom-observer',
  imports: [NgClass],
  templateUrl: './custom-observer.component.html',
  styleUrl: './custom-observer.component.css'
})
export class CustomObserverComponent implements OnInit{
  techstatus :string='techlist';
  techstatus2 :string='techlist';
  arr = ['Angular','C#','Sql','Web Api','Asp.Net MVC']
  constructor(private appservice :AppserviceService){}
  ngOnInit(): void {

  const custob1 = new Observable(observer => {
    
    setTimeout(() => {
      observer.next('Angular')
    }, 1000);
    setTimeout(() => {
      observer.next('C#')
    }, 2000);

    
    setTimeout(() => {
      observer.next('Sql')
      observer.error(new Error('unknown'))
      this.techstatus= 'error';
    }, 3000);
    
    setTimeout(() => {
      observer.next('Web API')
      // observer.complete();
      // this.techstatus= 'Complete';

    }, 4000);
    
    setTimeout(() => {
      observer.next('Asp.net MVC')
    }, 5000);            
  });
  
  custob1.subscribe(res => {
    console.log(res);
    this.appservice.print(res,"Container1")
  });


  const custob2 = new Observable(observer1 => {
      let count =0 ; 
      setInterval(() => {
        observer1.next(this.arr[count]);
        if (count>=4)
        {
          observer1.complete () 
          this.techstatus2= 'Complete'
        }
        count ++ 

      }, 1000);
  });
  custob2.subscribe(res2 =>{
    console.log(res2)
    this.appservice.print(res2,"Container2")
  });

  }

}

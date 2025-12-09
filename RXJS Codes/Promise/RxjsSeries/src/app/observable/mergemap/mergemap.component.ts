import { Component, OnInit } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';
import { from, map, mergeAll, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-mergemap',
  imports: [],
  templateUrl: './mergemap.component.html',
  styleUrl: './mergemap.component.css'
})
export class MergemapComponent implements OnInit {

  source = from(['Tech','Comedy','News']);
  getdata(data:any){
    return of(data + ' Vedio uploded');
  }
  constructor(private Appservice:AppserviceService){}
  ngOnInit(): void {

    this.source.pipe(
      map(data=>this.getdata(data))
    ).subscribe(res=>
      res.subscribe(res2 => 
      {
        console.log(res2);
        this.Appservice.print(res2,"container1");
      }
      )    
    );


    // merge all 
    this.source.pipe(
      map(data=>this.getdata(data)),
      mergeAll()
    ).subscribe(res=> 
    {
      console.log(res);
      this.Appservice.print(res,"container2");
    }
    )
    
    // mergemap
    this.source.pipe(
      mergeMap(res=>this.getdata(res))
    ).subscribe(res2=>
    {
      this.Appservice.print(res2,"container3");
    }
    )
    
    
  }

}

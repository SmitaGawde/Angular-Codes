import { Component, OnInit } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';
import { concatMap, delay, from, map, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-concatmap',
  imports: [],
  templateUrl: './concatmap.component.html',
  styleUrl: './concatmap.component.css'
})
export class ConcatmapComponent  implements OnInit {

  source = from(['Tech','Comedy','News']).pipe(delay(2000));
  getdata(data:any){
    return of(data + ' Vedio uploded');
  }
  constructor(private Appservice:AppserviceService){}
  ngOnInit(): void {
    // map operator

    this.source.pipe(map(data => this.getdata(data))).subscribe(
      res=>
        res.subscribe(
          res2=>{
            console.log(res2);
            this.Appservice.print(res2,"container1");
          }
        )
    )

    this.source.pipe(mergeMap(data=> this.getdata(data))).subscribe(
      res2=>
      {
        this.Appservice.print(res2,"container2");
      }
    )

    this.source.pipe(concatMap(data=> this.getdata(data))).subscribe(
      res2=>
      {
        this.Appservice.print(res2,"container3");
      }
    )

  }

}

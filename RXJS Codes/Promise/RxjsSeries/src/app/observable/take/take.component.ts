import { AfterViewInit, Component, ElementRef, OnInit, viewChild, ViewChild } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';
import { from, fromEvent, interval, take, takeLast, takeUntil, timer } from 'rxjs';

@Component({
  selector: 'app-take',
  imports: [],
  templateUrl: './take.component.html',
  styleUrl: './take.component.css'
})
export class TakeComponent implements OnInit ,AfterViewInit {

  @ViewChild('btn1') btn1!: ElementRef;
  
  members= from ( ['Smita','Rajesh','Vedanshi','Chiu','Kreesha','Anika','Priyansh','Avaneesh','Atharv','Shreesha','Saisha']);
  colors=from( ['Red','Green','aliceblue','aqua','indigo','blue','brown','darkviolet','maroon']);

  source = interval(1000);
  condition1 = timer(6000);
  
  constructor(private appservice:AppserviceService){}
  ngOnInit(): void {
    
      this.members.pipe(take(4)).subscribe(res=>{
        this.appservice.print(res,"Container1");
      });

      this.members.pipe(takeLast(4)).subscribe(res=>{
        this.appservice.print(res,"Container2");
      });


    
  }
ngAfterViewInit(): void {
      
      const condition2 = fromEvent(this.btn1.nativeElement,'click');
      this.source.pipe(takeUntil(condition2)).subscribe(res=>{
         this.appservice.print(res,"Container3");
      });
}

}

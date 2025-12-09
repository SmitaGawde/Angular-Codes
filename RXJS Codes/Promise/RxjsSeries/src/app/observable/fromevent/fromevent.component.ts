import { AfterViewInit, Component, ElementRef, OnInit, ViewChild, viewChild } from '@angular/core';
import { fromEvent } from 'rxjs';
import { AppserviceService } from '../../Services/appservice.service';

@Component({
  selector: 'app-fromevent',
  imports: [],
  templateUrl: './fromevent.component.html',
  styleUrl: './fromevent.component.css'
})
export class FromeventComponent implements AfterViewInit {

    constructor(private appservice:AppserviceService ){    }
    @ViewChild('btnadd', { static: false }) btnadd! : ElementRef ;
    
    count :number= 1 ;
    ngAfterViewInit(): void {
      fromEvent(this.btnadd.nativeElement ,'click').subscribe(res=> {
        
        let coutval = "vedio " + this.count ++ ; 
        console.log(res)
        this.appservice.print(coutval,'Container1');
         this.appservice.print(coutval,'Container2');
      })
    }
    

}

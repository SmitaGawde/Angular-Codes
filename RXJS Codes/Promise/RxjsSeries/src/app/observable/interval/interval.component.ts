import { Component, OnInit } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';
import { interval, Subscription, timer } from 'rxjs';

@Component({
  selector: 'app-interval',
  imports: [],
  templateUrl: './interval.component.html',
  styleUrl: './interval.component.css'
})
export class IntervalComponent implements OnInit {

    broadcastServiceinter = interval(1000);
    broadcastServicetimer = timer(5000,1000);
    vedioSubscriptionint! : Subscription;
    vedioSubscriptiontimer! : Subscription;

    constructor(private appservice:AppserviceService)
    {}



      ngOnInit(): void {
        this.vedioSubscriptionint = this.broadcastServiceinter.subscribe(res=>
        {
            console.log(res);
            let coutval = "vedio " + res; 
            this.appservice.print(coutval,"intervaluser1")
            this.appservice.print(coutval,"intervaluser2")
            if (res == 6 )
            {
              this.vedioSubscriptionint.unsubscribe();
            }
        }
        )

        this.vedioSubscriptiontimer = this.broadcastServicetimer.subscribe(res1=>
        {
            console.log(res1);
            let coutval1 = "vedio " + res1; 
            this.appservice.print(coutval1,"Timeruser1")
            this.appservice.print(coutval1,"Timeruser2")
            if (res1 == 6 )
            {
              this.vedioSubscriptiontimer.unsubscribe();
            }
        }
        )
      }
    
}

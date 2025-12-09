import { Component, OnInit } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';
import { concat, interval, map, take } from 'rxjs';

@Component({
  selector: 'app-concat',
  imports: [],
  templateUrl: './concat.component.html',
  styleUrl: './concat.component.css'
})
export class ConcatComponent implements OnInit {

  source1 = interval(1000);
  source2 = interval(500);
  source3 = interval(2000);

  constructor(private appservice:AppserviceService){}

  ngOnInit(): void {
    const sourcetech =  this.source1.pipe(take(5),map(data=> 'Tech Vedio ' + (data + 1) ));

    const sourceComedy = this.source2.pipe(take(4),map(data=> 'Comedy Vedio ' + (data + 1)));

    const sourceNews = this.source3.pipe(take(3),map(data=> 'News Vedio ' + (data + 1)));

    concat(sourcetech,sourceComedy,sourceNews).subscribe(res=>
    {
      this.appservice.print( res,'Container4');
    });
  }

}

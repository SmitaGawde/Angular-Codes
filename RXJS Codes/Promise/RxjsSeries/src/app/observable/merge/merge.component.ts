import { Component, OnInit } from '@angular/core';
import { interval, map, merge, take } from 'rxjs';
import { AppserviceService } from '../../Services/appservice.service';

@Component({
  selector: 'app-merge',
  imports: [],
  templateUrl: './merge.component.html',
  styleUrl: './merge.component.css'
})
export class MergeComponent implements OnInit {

  source1 = interval(1000);
  source2 = interval(500);
  source3 = interval(2000);

  constructor(private appservice:AppserviceService){}

  ngOnInit(): void {
    const sourcetech =  this.source1.pipe(take(5),map(data=> 'Tech Vedio ' + (data + 1) ));

    const sourceComedy = this.source2.pipe(take(4),map(data=> 'Comedy Vedio ' + (data + 1)));

    const sourceNews = this.source3.pipe(take(3),map(data=> 'News Vedio ' + (data + 1)));

    merge(sourcetech,sourceComedy,sourceNews).subscribe(res=>
    {
      this.appservice.print( res,'Container4');
    });
  }

}

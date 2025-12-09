import { Component, OnInit } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';

@Component({
  selector: 'app-asyc-subject',
  imports: [],
  templateUrl: './asyc-subject.component.html',
  styleUrl: './asyc-subject.component.css'
})
export class AsycSubjectComponent implements OnInit {

  constructor(private appservice:AppserviceService){}
  ngOnInit(): void {
    this.appservice.AsyncVedio.subscribe(res=>
    {
      console.log( res);      
    });
  }
  AddVedio(Vedio:any)
  {
    this.appservice.AsyncVedio.next(Vedio.value);
  }

  CompleteSub()
  {
    this.appservice.AsyncVedio.complete();
  }


}

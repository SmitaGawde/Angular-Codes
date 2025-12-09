import { Component, OnInit } from '@angular/core';
import { AppserviceService } from '../../Services/appservice.service';
import { NgFor } from '@angular/common';
import { stringify } from 'querystring';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-replay-subject',
  imports: [NgFor],
  templateUrl: './replay-subject.component.html',
  styleUrl: './replay-subject.component.css'
})
export class ReplaySubjectComponent implements OnInit {

Vediolist = ['Vedio0','Vedio1'];

Vediolist2 = ['angular'];
Vediolist3 = ['c'];
strsub :string='U'
strsub1 :string='U'
strsub2 :string='U'
sub!:Subscription;
sub1!:Subscription;
sub2!:Subscription;
buttoncaption:string = 'Subscribe' ;
button1caption:string = 'Subscribe' ;
button2caption:string = 'Subscribe  ' ;
source1 = interval(2000);
constructor(private appservice:AppserviceService){}

ngOnInit(): void {


}
GetVedio(vedioname:any)
{
  let vedioName ='Vedio' +  vedioname.value;
  this.Vediolist.push(vedioName);
  this.appservice.vedio.next (vedioName)
  
}
Subscribe()
{
  if (this.strsub == 'S' )
  {
    this.sub.unsubscribe();
    this.buttoncaption = "Subscribe";
    this.strsub = 'U'
  }
  else
  {
    this.buttoncaption = "Unsubscribe";
    this.sub=  this.source1.subscribe(res=>
    {
      let vedioName ='Vedio' +  res;
      this.Vediolist.push(vedioName);
      this.appservice.vedio.next (vedioName)
      console.log(vedioName);
    })
    this.strsub = 'S'

  }
}
Subscribe1()
{
  if (this.strsub1 == 'S' )
  {
    this.sub1.unsubscribe();
    this.button1caption = "Subscribe";
    this.strsub1 = 'U'
  }
  else
  {
    this.button1caption = "Unsubscribe";
    this.sub1 =  this.appservice.vedio.subscribe(res=>
    {
      this.Vediolist2.push(res);
    })
    this.strsub1 = 'S'
  }
}
Subscribe2()
{
  if (this.strsub2 == 'S' )
  {
    this.sub2.unsubscribe();
    this.button2caption = "Subscribe";
    this.strsub2 = 'U' 
  }
  else
  {
    this.button2caption = "Unsubscribe";
    this.sub2 =  this.appservice.vedio.subscribe(res=>
    {
      this.Vediolist3.push(res);
    })
    this.strsub2 = 'S' 
  }
}
}

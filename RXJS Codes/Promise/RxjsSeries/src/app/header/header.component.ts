import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AppserviceService } from '../Services/appservice.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterLink,NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
align = "right"
constructor(private appservice:AppserviceService){}
exlusive:boolean=false;

ngOnInit(): void {
  this.appservice.Exlusive.subscribe(res=>
  {
    this.exlusive = res;
  });
}

}

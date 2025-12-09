import { Component, Output, EventEmitter, OnInit } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent  {
  @Output() Getusers = new EventEmitter();
  users:string[] = ['Vedahnshi','Smita','Rajesh','Gawde','Atharv','Avaneesh']

  fillUsers() 
  {
    this.Getusers.emit(this.users);
  }
  // ngOnInit()  {

  //     this.Getusers.emit(this.users);

  // }
}

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserComponent } from './user/user.component';

@Component({
  selector: 'app-root',
  imports: [UserComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
  username :string='';
  city : string='';
  Selectuser(user:string)
  {
    this.username=user;    
  }
    Selectcity(city:string)
  {
    this.city=city;    
  }

  Cricketers = ['Anil','Sachin','Rahul','Saurabh','Virat','Virendra','Rohit']


}

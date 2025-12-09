import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
 users= [
  {
    id :1,
    name:'Smita',
    age:41,
    email:'smita@gmail.com'
  },
  {
    id :2,
    name:'Rajesh',
    age:45,
    email:'rajesh@gmail.com'
  },
  {
    id :3,
    name:'Vedanshi',
    age:3,
    email:'Vedanshi@gmail.com'
  },
  {
    id :4,
    name:'Chiu',
    age:3,
    email:'Chiu@gmail.com'
  },
 ]
}

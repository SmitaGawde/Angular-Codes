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

  usernames:null|string[] = [] ;

  HandleUsers(users:string[])
  {
    console.log(users);
    this.usernames= users;
  }
}

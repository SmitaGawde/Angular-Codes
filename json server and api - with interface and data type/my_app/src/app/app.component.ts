import { Component } from '@angular/core';

import { GetusersService } from './services/getusers.service';
import { user } from './Interfaces/user';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  usersdata:user[]=[] ;
  constructor(private getusers :GetusersService){}
  ngOnInit()
  {
    this.getusers.getusersdata().subscribe((data:user[]) =>
    {
      this.usersdata = data
      console.log(data)
    }
    );
  }
}

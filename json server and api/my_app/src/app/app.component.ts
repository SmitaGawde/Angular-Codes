import { Component } from '@angular/core';

import { GetusersService } from './services/getusers.service';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  usersdata:any ;
  constructor(private getusers :GetusersService){}
  ngOnInit()
  {
    this.getusers.getusersdata().subscribe((data:any) =>
    {
      this.usersdata = data
      console.log(data)
    }
    );
  }
}

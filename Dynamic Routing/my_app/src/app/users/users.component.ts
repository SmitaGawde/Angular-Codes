import { Component } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {

  constructor(private route:ActivatedRoute){}
  name :string|null=''
  ngOnInit()
  {
    this.route.params.subscribe(param=>
      // console.log(param)
      this.name = param['name']
    )
  }
}

import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
// getting data from home component to profile conmponent using routing
constructor(private route:ActivatedRoute)
{

}
username:string|null = "";
strUsername :string|null = "";
ngOnInit():void
{
  let name = this.route.snapshot.paramMap.get('name');
  console.log(name); 
  this.username=name; 
   this.route.queryParams.subscribe(param=>(
      // console.log(param['name']);
      this.username = param['name']
  ))
  this.route.data.subscribe(data=>(
    this.strUsername=data['name']
  ))
}

}

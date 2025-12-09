import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
@Input() counter :number = 0 ;
  // constructor()
  // {
  //   console.log("Constructor method");
  // }
  // ngOnInit()
  // {
  //   console.log("ngOnInit method");
  // }
  // ngOnDestroy()
  // {
  //   console.log("ngOnDestroy method");
  // }
  ngOnChanges()
  {
    console.log("ngOnChange method");
  }
}

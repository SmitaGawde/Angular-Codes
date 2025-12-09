import { afterNextRender, afterRender, Component, ViewChild, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserComponent } from './user/user.component';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [UserComponent,NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  @ViewChild ('User') UserComponent :any;
  title = 'my_app';
  counter =0 ; 
   constructor()
  {
  afterRender(()=>
  {
    console.log("afterRender");
  }
  );
  afterNextRender(()=>
  {
    console.log("afterNextRender")   ;
  });
  }
  updateCounter()
  {
    this.counter++;
  }
 
  
}

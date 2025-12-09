import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  name =new FormControl('Smita');
  password = new FormControl('smita@123');
  displayvalue()
  {
    console.log(this.name.value);
    console.log(this.password.value);
  }
  Setvalues () 
  {
    this.name.setValue("Rajesh");
    this.password.setValue("rajesh@1334");
  }
}

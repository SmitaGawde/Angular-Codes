import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, NG_ASYNC_VALIDATORS, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule,NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
profileForm= new FormGroup(
  {
    name: new FormControl('',[Validators.required]),
    password :new FormControl('',[Validators.minLength(8),Validators.required]),
    email:new FormControl ('',[Validators.required,Validators.maxLength(50),Validators.pattern('[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$')]) 
  }
);

get name(){
  return this.profileForm.get('name');
}
get password(){
  return this.profileForm.get('password');
}
get email(){
  return this.profileForm.get('email');
}
OnSubmit()
{
  console.log(this.profileForm.value); 
}
// setvalue()
// {
//   this.profileForm.setValue(
//     {
//       name: 'Smita',
//       password: 'smita@123',
//       email:'smita@gmail.com'
//     }
//   );

// }

}

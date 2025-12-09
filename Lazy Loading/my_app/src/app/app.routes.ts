import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './about/about.component';
import { HammerModule } from '@angular/platform-browser';
import { HomeComponent } from './home/home.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { ProfileComponent } from './profile/profile.component';

export const routes: Routes = [
    {path:'login',component:LoginComponent},
    // {path:'contact',component:ContactComponent},
    {path:'contact',loadComponent:()=>import('./contact/contact.component').then((c)=>c.ContactComponent)}, // lazy loading
    {path:'about',component:AboutComponent},
    {path:'profile',component:ProfileComponent,data:{name:'Smita'}},
    {path:'',component:HomeComponent},
    {path:'**',component:PagenotfoundComponent},
];



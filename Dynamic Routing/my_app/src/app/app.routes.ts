import { Routes } from '@angular/router';
import { UsersComponent } from './users/users.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    {path:'users/:id/:name',component:UsersComponent},
    {path:'',component:HomeComponent}
];

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { user } from '../Interfaces/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GetusersService {

  constructor(private  http:HttpClient) { }
  getusersdata():Observable<user[]>
  {
    const url = "http://localhost:3000/users";
    return this.http.get<user[]>(url);
  }
}

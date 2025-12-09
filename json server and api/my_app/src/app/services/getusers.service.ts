import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GetusersService {

  constructor(private  http:HttpClient) { }
  getusersdata()
  {
    const url = "http://localhost:3000/users";
    return this.http.get(url);
  }
}

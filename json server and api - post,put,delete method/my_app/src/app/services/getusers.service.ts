import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { user } from '../Interfaces/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GetusersService {

  constructor(private  http:HttpClient) { }
  ngOnInit()
  {
    this.getusersdata() ;
  }
  url = "http://localhost:3000/users";
  getusersdata():Observable<user[]>
  { 
    return this.http.get<user[]>(this.url);
  }
  SaveUsers(user:user):Observable<user>
  {
    return this.http.post<user>(this.url,user);
  }
  DeleteUsers(id:string):Observable<user>
  {    
    return this.http.delete<user>(this.url + "/" + id);
    
  }

  Selectuser(id:string):Observable<user>
  {    
    return this.http.get<user>(this.url + "/" + id);
  }
   updateUsers(user:user):Observable<user>
  {
    return this.http.put<user>(this.url+ "/" + user.id,user );
  }
}

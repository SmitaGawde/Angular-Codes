import { Component } from '@angular/core';
import {  Idata } from '../Interface/Idata';

@Component({
  selector: 'app-datathroughapi',
  imports: [],
  templateUrl: './datathroughapi.component.html',
  styleUrl: './datathroughapi.component.css'
})

export class DatathroughapiComponent {
  

  data :Idata[]= [] ;
  url ='https://jsonplaceholder.typicode.com/posts';
  fetchdata()
  {
    fetch(this.url).then(
      response => response.json()
    ).then((json:Idata[]) => 
      // console.log(json);
      this.data =json
    );
  }
  fetchdatathroughapiandpromise()
  {
    
  }

}

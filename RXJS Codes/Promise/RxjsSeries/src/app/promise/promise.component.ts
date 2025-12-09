import { Component } from '@angular/core';
import { rejects } from 'node:assert';
import { timeout } from 'rxjs';
import { DatathroughpromiseComponent } from '../datathroughpromise/datathroughpromise.component';
import { DatathroughapiComponent } from '../datathroughapi/datathroughapi.component';
import { DatathroughasyncComponent } from '../datathroughasync/datathroughasync.component';

@Component({
  selector: 'app-promise',
  imports: [],
  templateUrl: './promise.component.html',
  styleUrl: './promise.component.css'
})
export class PromiseComponent {

  resultobject = {
    Brand:'Dell',
    memory :'2 TB',
    color:'Black',
    status:'Dell is purchased'
  }
  DellisAvailable()
  {
    return true;
  }
  HPisAvailable()
  {
    return false;
  }
  Delllaptop = {
    Brand:'Dell',
    memory :'2 TB',
    color:'Black',
    status:'Dell is purchased'
  };    

  Hplaptop = {
    Brand:'HP',
    memory :'1 TB',
    color:'Silver',
    status:'HP is purchased'
  };  

  noLaptop = {
    Brand:'not available',
    memory :'NA',
    color:'NA',
    status:'No Laptop is purchased'
  };  
// myFucntion () 
// {
//   console.log("My Function called");
// }

  buyLaptop =new  Promise((resolve,reject)=>
  {
    if (this.DellisAvailable())
    {
      return setTimeout(() => {      
          resolve(this.Delllaptop)
          this.resultobject = this.Delllaptop
      }
      ,3000);
    }
    else if (this.HPisAvailable())
    {
      return setTimeout(() => {
        resolve(this.Hplaptop)
        this.resultobject = this.Hplaptop
      }, 3000);
    }
    else
    {
      return setTimeout(() => {
        reject(this.noLaptop)
        this.resultobject = this.noLaptop
      }, 3000);
    }
  });

}

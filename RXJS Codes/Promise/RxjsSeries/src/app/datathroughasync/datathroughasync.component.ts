import { Component } from '@angular/core';

@Component({
  selector: 'app-datathroughasync',
  imports: [],
  templateUrl: './datathroughasync.component.html',
  styleUrl: './datathroughasync.component.css'
})
export class DatathroughasyncComponent {

 resultobject = {
    Brand:'Dell',
    memory :'2 TB',
    color:'Black',
    status:'Dell is purchased'
  }
  DellisAvailable()
  {
    return false;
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

  async getdata () 
  {
    if (this.DellisAvailable())
    {
      this.resultobject = await this.Delllaptop
    }
     else if (this.HPisAvailable())
    {
      this.resultobject = await this.Hplaptop
    }
    else
    {
      this.resultobject = await this.noLaptop
    }


  }


}

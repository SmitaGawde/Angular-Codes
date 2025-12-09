import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GetusersService } from './services/getusers.service';
import { user } from './Interfaces/user';
import { NgIf } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [FormsModule,NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  selecteduser :user|undefined;
  usersdata:user[]=[] ;
  constructor(private getusers :GetusersService){}
  ngOnInit()
  {
    this.getUsersdata();
  }
  getUsersdata()
  {
    this.getusers.getusersdata().subscribe((data:user[]) =>
    {
      this.usersdata = data
      console.log(data)
    }
    );
  }

  saveUsers(user:user)
  {
    if (this.selecteduser == undefined)
    {
      this.getusers.SaveUsers(user).subscribe((data:user)=>
        // console.log(data)
        this.getUsersdata()
      )
    }
    else
    {
      if (confirm("Do you want to update the data?") === true)
      {
        const userdata ={...user,id:this.selecteduser.id};
        this.getusers.updateUsers(userdata).subscribe((data)=>
        {
          // if (data)
          // {
            this.getUsersdata();
            this.selecteduser= undefined;
          // }
        })
      }
    }

  }

  deleteusers(id:string)
  {
    if (confirm("Do you want to delete the data?") === true)
    {
    this.getusers.DeleteUsers(id).subscribe((data:user)=>
      // console.log(data)
      this.getUsersdata()
    )
    }
  }
  Selectusers(id:string)
  {
    this.getusers.Selectuser(id).subscribe((data:user)=>
      {
        console.log(data);
        this.selecteduser =data;
        // this.getUsersdata()
      }
    )
  }


}

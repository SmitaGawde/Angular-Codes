import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { debounce, debounceTime, distinctUntilChanged, fromEvent, map } from 'rxjs';

@Component({
  selector: 'app-debounce',
  imports: [],
  templateUrl: './debounce.component.html',
  styleUrl: './debounce.component.css'
})
export class DebounceComponent implements AfterViewInit {
  @ViewChild('input1') myinput1! :ElementRef;
  strinput :string = '' ;
  @ViewChild('input2') myinput2! :ElementRef;
  strinput2 :string = '' ;
  ngAfterViewInit(): void {

    const searchItem = fromEvent<any>(this.myinput1.nativeElement,'keyup').pipe(
      map(event => event.target.value),
      debounceTime(500)
    )
    .subscribe(res=>
    {
      this.strinput= res;
      console.log(res);
    }
    )

    
    const searchItem2 = fromEvent<any>(this.myinput2.nativeElement,'keyup').pipe(
      map(event => event.target.value),
      debounceTime(1000),
      distinctUntilChanged()
    )
    .subscribe(res=>
    {
      this.strinput2= res;
      console.log(res);
    }
    )

  }
}

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyConvertor'
})
export class CurrencyConvertorPipe implements PipeTransform {

  transform(value: number, ...args:string[]): unknown {
    if (args.length > 0  )
    {
        let data = args[0];
        if (data == 'INR')
        {
            return value / 85;
        }
        else if  ( data == 'Yen' )
        {
            return value / 12 ;
        }
        else
        {
          return value / 85;
        }

    }
    else
    {
       return value / 85;
    }
  }

}

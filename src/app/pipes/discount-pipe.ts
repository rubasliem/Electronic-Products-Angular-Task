import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount'
})
export class DiscountPipe implements PipeTransform {
  //discount 25%
  transform(value:number): number {
    return (value*.25)-25;
  }
  
}

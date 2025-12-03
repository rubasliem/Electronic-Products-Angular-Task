import { Directive, ElementRef, HostListener, Input, input } from '@angular/core';

@Directive({
  selector: '[appShadowCard]'
})
export class ShadowCard {
  
  @Input() externalColor:string='green'
  @Input() default:string='pink'

  constructor(private elem:ElementRef<any>) {
   }

   ngOnChanges(){      //input بتشتغل على اي حاجه جايه من
    this.elem.nativeElement.style.transaction='all 0.3s ease'
   }

   @HostListener('mouseover') over(){
    this.elem.nativeElement.style.boxShadow=`0 4px 8px 0 ${this.externalColor}`
    this.elem.nativeElement.style.transform='scale(1.10)'
    this.elem.nativeElement.style.borderRadius ='30px'
   }
   @HostListener('mouseout') out(){
    this.elem.nativeElement.style.boxShadow=`0 4px 8px 0 ${this.default}`
    this.elem.nativeElement.style.transform='scale(1)'
    this.elem.nativeElement.style.borderRadius ='0'
   }

}

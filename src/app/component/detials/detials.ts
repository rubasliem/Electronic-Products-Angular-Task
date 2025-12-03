import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StaticProducts } from '../../services/static-products';
import { Iproduct } from '../../models/iproduct';
import { Location } from '@angular/common';
import { ApiProducts } from '../../services/api-products';

@Component({
  selector: 'app-detials',
  imports: [],
  templateUrl: './detials.html',
  styleUrl: './detials.css'
})
export class Detials {

  currentId:number=0;
  product:Iproduct|null=null
  currentIdIndex:number=0
  idsArry:number[]

 constructor( private _activatedRoute:ActivatedRoute,
  private _staticProductsService:StaticProducts ,
  private ApiProductSer:ApiProducts,
  private _location :Location ,
  private router:Router  ){
      //اراي بتاعت البرودكت
      this.idsArry = this._staticProductsService.mapProductsToIds()
  }

ngOnInit(): void {
  // اشتراك في تغيّر الـ id من الـ route
  this._activatedRoute.paramMap.subscribe((paramMap) => {
    this.currentId = Number(paramMap.get('id'));
    
    this.ApiProductSer.getProductById(this.currentId).subscribe({
      next: (res) => {
        this.product = res;
      },
      error: (err) => {
        console.log(err);
      }
    });
  });
}

 
 goBack(){
  this._location.back();
 }

 prev(){
  //اللي انا واقفه عليهIndex
   this.currentIdIndex=this.idsArry.findIndex((id)=>id==this.currentId)
   if(this.currentIdIndex != this.idsArry.length-1){
    this.router.navigateByUrl(`/Details/${this.idsArry[this.currentIdIndex+1]}`);
   }
    }

 next(){
   this.currentIdIndex = this.idsArry.findIndex((id) => id == this.currentId)
   if(this.currentId != 0)
   this.router.navigateByUrl(`/Details/${this.idsArry[this.currentIdIndex-1]}`);
   
 }
}

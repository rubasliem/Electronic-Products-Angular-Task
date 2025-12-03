import { Injectable } from '@angular/core';
import { Iproduct } from '../models/iproduct';

@Injectable({
  providedIn: 'root'
})
export class StaticProducts {
  products:Iproduct[]

  constructor(){
    this.products=[
      {id:1,name:"Laptop",price:25000,quantity:1,categID:1,imageUrl:"img/laptop.webp"},
      {id:2,name:"Mobile",price:20000,quantity:0,categID:2,imageUrl:"img/iphone.jpg"},
      {id:5,name:"Smart Watch",price:10000,quantity:2,categID:5,imageUrl:"img/smWatch.jpg"},
      {id:3,name:"Tablet",price:10000,quantity:10,categID:3,imageUrl:"img/tablet.webp"},
      {id:4,name:"Bluetooth",price:8000,quantity:0,categID:4,imageUrl:"img/blutooth.webp"},
      {id:6,name:"Anker soundcore",price:9000,quantity:3,categID:6,imageUrl:"img/earBodies1.webp"},
      {id:7,name:"VR Headset",price:15000,quantity:1,categID:7,imageUrl:"img/vrHeadset.webp"},
      {id:8,name:"Ear Bodies",price:7000,quantity:0,categID:8,imageUrl:"img/earBodies2.jpeg"},
    ]
}

getAllProduct():Iproduct[]{
  return this.products
}

getProductByID(id:number):Iproduct|null{
  let FoundedPrd = this.products.find((prd)=>prd.id==id);
  return FoundedPrd ? FoundedPrd : null ;
}

getProductsByCatID(catId:number):Iproduct[]{
  if(catId==0){
    return this.products
  }else{
    return this.products.filter((prd)=> prd.categID==catId)
  }
}

//id فنكشن شايله اراي فيها كل
mapProductsToIds():number[]{
  return this.products.map((prd)=>prd.id)
}
}


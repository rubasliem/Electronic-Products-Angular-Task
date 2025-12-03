import { AfterViewInit, Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Icategory } from '../../models/icategory';
import { CommonModule } from '@angular/common';
import { Products } from '../products/products';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { ShadowCard } from '../../directives/shadow-card';

@Component({
  selector: 'app-order',
  imports: [FormsModule,CommonModule,Products,DiscountPipe,ShadowCard],
  templateUrl: './order.html',
  styleUrl: './order.css'
})
export class Order implements AfterViewInit {
   selectCatID:number=0
   category:Icategory[];

   myDte:Date=new Date()

   recievedTotalPrice:number=0

   @ViewChild('userNameInp') myInp!:ElementRef  //not null assertion operator
   @ViewChild(Products) prdComponentObj !: Products
   
   constructor(){
       this.category=[
      {id:1,name:"Laptop"},
      {id:2,name:"Mobile"},
      {id:3,name:"Tablet"},
      {id:4,name:"Bluetooth"},
      {id:5,name:"Smart Watch"},
      {id:6,name:"Anker soundcore"},
      {id:7,name:"VR Headset"},
      {id:8,name:"Ear Bodies"},
    ]
  }

  ngAfterViewInit(): void {
    this.myInp.nativeElement.value="ruba"
    // console.log(this.prdComponentObj.products.totalOrderPrice)
  }

  
  calcTotalPrice(top:number){
    this.recievedTotalPrice=top


  }
}

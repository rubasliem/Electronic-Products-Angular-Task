import { Component, EventEmitter, Input, OnChanges, OnInit, Output, output, SimpleChanges } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { CommonModule } from '@angular/common';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';
import { ShadowCard } from '../../directives/shadow-card';
import { Router } from '@angular/router';
import { ApiProducts } from '../../services/api-products';
   

@Component({
  selector: 'app-products',
  imports: [CommonModule,FormsModule,ShadowCard],
  templateUrl: './products.html',
  styleUrl: './products.css'
})

export class Products implements OnChanges,OnInit{

  // selectCatID:number=0
  total:number=0
  filterProducts:Iproduct[]=[];

  products:Iproduct[]=[]  as Iproduct[]
  // category:Icategory[]

  //event لازم اعرف  
@Output() totalPriceChanged: EventEmitter<number>; // eventEmitter <--> بعرفه بيكون من النوع event اي 
//parent جايلي من 
@Input() recievedCatID:number=0

  constructor(private _ApiProductService:ApiProducts,
    private router:Router
  ){

    // this.products=this._staticProductsService.getAllProduct()

    this.filterProducts = this.products  // product في الاول هنشيل كل اللي في

    this.totalPriceChanged = new EventEmitter<number>()
    
  }
  ngOnInit(): void {
    console.log('ngOnInit called - fetching products...');
    this._ApiProductService.getAllProducts().subscribe({
      next:(res)=>{
        console.log('Products received:', res);
        this.products = res;
        this.filterProducts = this.products;
        console.log('filterProducts:', this.filterProducts);
      },
      error:(err)=>{
        console.error('Error fetching products:', err);
      }, 
    })
  }

  ngOnChanges(){
    if(this.recievedCatID === 0) {
      this.filterProducts = this.products;
    } else {
      this._ApiProductService.getProductByCatId(this.recievedCatID).subscribe({
        next:(res)=>{
          this.filterProducts = res;
        },
        error:(err)=>{
          console.error('Error fetching products by category:', err);
        },
      })
    }
  }

  buy(countInput:string,price:number){
    this.total+=parseFloat(countInput)*price

    //fire event :
    this.totalPriceChanged.emit(this.total)
  }


  navigateToDetails(id:number){
    // this.router.navigateByUrl(`/Details/${id}`)
    this.router.navigate(['/Details',id])
  }

  // updateFilteredProducts(){
  //   if(this.recievedCatID==0){
  //     this.filterProducts=this.products
  //     }else{
  //   this.filterProducts=this.products.filter((prd)=>prd.categID==this.recievedCatID)
  // }// المتفلترة array كدا هعرض
  // }

}
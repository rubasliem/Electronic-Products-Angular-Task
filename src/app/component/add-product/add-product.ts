import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { Icategory } from '../../models/icategory';
import { Iproduct } from '../../models/iproduct';
import { ApiProducts } from '../../services/api-products';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-product',
  imports: [FormsModule,CommonModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {

  categories:Icategory[];
  newProduct:Iproduct ={} as Iproduct;
  selectedFile: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;
  
  constructor(private _ApiProductService:ApiProducts,
    private router:Router){
    this.categories=[

       {
      id: 1,
      name: "Laptop"
    },
    {
      id: 2,
      name: "Mobile"
    },
    {
      id: 5,
      name: "Smart Watch"
    },
    {
      id: 4,
      name: "Bluetooth"
    },
    {
      id: 5,
      name: "Smart Watch"
    },
    {
      id: 6,
      name: "Anker soundcore"
    },
    {
      id: 7,
      name: "VR Headset"
    },
    {
      id: 8,
      name: "Ear Bodies"
    }

    ]
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      
      // Create image preview and convert to Base64
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result;
        this.imagePreview = result || null;
        // Save as Base64 so it can be displayed anywhere
        this.newProduct.imageUrl = result as string;
      };
      reader.readAsDataURL(file);
      
      console.log('File selected:', file.name);
      console.log('Image will be saved as Base64 data');
    }
  }

  removeImage() {
    this.selectedFile = null;
    this.imagePreview = null;
    this.newProduct.imageUrl = '';
  }

  addNewProduct(){
    console.log('Adding product:', this.newProduct);
    
    this._ApiProductService.addProduct(this.newProduct).subscribe({
      next:(response)=>{
        console.log('Product added successfully:', response);
        alert('Product added successfully ✅');
        this.router.navigate(['/Products'])
      },
      error:(err: any)=>{
        console.error('Error adding product:', err);
        alert('Error adding product ❌');
      }
    })
  }
  

}

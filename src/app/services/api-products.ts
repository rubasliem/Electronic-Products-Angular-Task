import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iproduct } from '../models/iproduct';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Products } from '../component/products/products';
import { UserAuth } from './user-auth';

@Injectable({
  providedIn: 'root'
})
export class ApiProducts {

  constructor(private httClient:HttpClient,private _UserAuthService:UserAuth){}

  getAllProducts():Observable<Iproduct[]>{
    return this.httClient.get<Iproduct[]>(`${environment.baseUrl}/products`,{
    headers:new HttpHeaders({
      "authorization":this._UserAuthService.getToken()
    })
  });
}

  getProductById(id:number):Observable<Iproduct>{
    return this.httClient.get<Iproduct>(`${environment.baseUrl}/products/${id}`)
  }

  getProductByCatId(catId:number):Observable<Iproduct[]>{
    let searchString = new HttpParams()
    searchString = searchString.append("catId",catId)
    searchString = searchString.append("limit",5)

    return this.httClient.get<Iproduct[]>(`${environment.baseUrl}/products`,{params:searchString});
  }
  
  addProduct(newPro:Iproduct):Observable<Iproduct>{
    return this.httClient.post<Iproduct>(`${environment.baseUrl}/products`,newPro)
  }
  
  deleteProductById(){

  }

  updateProductById(){

  }
}

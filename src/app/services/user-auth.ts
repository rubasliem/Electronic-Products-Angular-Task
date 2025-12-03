import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserAuth {

  private authSubject: BehaviorSubject<boolean>;   // not null operator

  constructor(){
    this.authSubject=new BehaviorSubject<boolean>(false)
  }

  login(){
    localStorage.setItem('token','l;vmvlvnSFEKLD?s')
    this.authSubject.next(true)
  }

  logout(){
    localStorage.removeItem('token')
    this.authSubject.next(false)
  }

  getUserLogged():boolean{
    return localStorage.getItem('token')?true:false;
  }

  getToken():any{
    return localStorage.getItem("token")?localStorage.getItem("token"):""
  }

  getAuthSubject():BehaviorSubject<boolean>{
    return this.authSubject
  }

}

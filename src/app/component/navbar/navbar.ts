import { Component } from '@angular/core';
import { StaticProducts } from '../../services/static-products';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserAuth } from '../../services/user-auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive,CommonModule],
  providers:[StaticProducts],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  isUserLoggedIn!:boolean
  // ويكون مختلف عن اللي الكل شايفه خد السيرفس وكريت منها انستانس للكمبوننت دا لوحده
  constructor(private _staticProductsService:StaticProducts,
    private userAuthSer:UserAuth){}

    ngOnInit():void{
      // this.isUserLoggedIn = this.userAuthSer.getUserLogged()
    

    this.userAuthSer.getAuthSubject().subscribe({
      next:(status)=>{
        this.isUserLoggedIn=status
      }
    })
}
}
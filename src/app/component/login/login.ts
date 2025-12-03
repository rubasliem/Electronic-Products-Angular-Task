import { Component } from '@angular/core';
import { UserAuth } from '../../services/user-auth';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

    isUserLogged: boolean;

      user={
      name:'',
      email:'',
      password:'',
      confPs:'',
      agree: false}

  constructor(
    private userAuthSer: UserAuth,
    private router: Router
  ) {
    this.isUserLogged = this.userAuthSer.getUserLogged();
  }

  login() {
    this.userAuthSer.login();
    this.isUserLogged = this.userAuthSer.getUserLogged();
    this.router.navigate(['/Products']);
  }

  logout() {
    this.userAuthSer.logout();
    this.isUserLogged = this.userAuthSer.getUserLogged();
    this.router.navigate(['/login']);
  }

  // إذا تريد إضافة مستخدم، يجب تعريفها خارج الدوال الأخرى:
  addNewUser() {
  //   this._ApiProductService.addProduct(this.addUser).subscribe({
  //     next: () => {
  //       alert('Register successfully ✅');
  //       this.router.navigateByUrl('/products');
  //     },
  //     error: (err: any) => {
  //       alert("Error adding :( ")
  //       console.error(err);
  //     }
  //   });
   }
 
}
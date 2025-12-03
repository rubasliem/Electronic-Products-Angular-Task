import { Routes } from '@angular/router';
import { Home } from './component/home/home';
import { Products } from './component/products/products';
import { AboutUs } from './component/about-us/about-us';
import { Detials } from './component/detials/detials';
import { NotFound } from './component/not-found/not-found';
import { Vision } from './component/vision/vision';
import { Values } from './component/values/values';
import { Login } from './component/login/login';
import { authGuard } from './guards/auth-guard';
import { AddProduct } from './component/add-product/add-product';

export const routes: Routes = [
    {path:'',redirectTo:'Home',pathMatch:'full'},
    {path:'Home',component:Home},
    {path:'Products',component:Products,canActivate:[authGuard]},
    {path:'Details/:id',component:Detials},
    {path:'About',component:AboutUs,children:[ //nested routing
        // {path:'',pathMatch:'full',redirectTo:'vision'},
        {path:'vision',component:Vision},
        {path:'values',component:Values}
    ]},
    {path:'Details',component:Detials},
    {path:'login',component:Login},
    {path:'add-product',component:AddProduct},
    {path:'**',component:NotFound} //لازم يبقا اخر عنصر في الارياي مينفعش يبقا اول باثfrist matchines
    
];

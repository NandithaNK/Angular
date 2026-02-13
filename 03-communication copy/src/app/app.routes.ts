import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductAddComponent } from './product-add/product-add.component';
import { AuthGuard } from './auth-gaurd';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
  //{ path: 'products', component: ProductListComponent},// canActivate: [authGuard] },
    { path: 'products', component: ProductListComponent, canActivate: [AuthGuard] },
    { path: 'products/add', component: ProductAddComponent },
    { path: 'login', component: LoginComponent },
    { path: '**', redirectTo: 'home' },
    

];
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductListComponent } from './product-list/product-list.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ProductAddComponent } from './product-add/product-add.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule, ProductAddComponent, HomeComponent, ProductListComponent, NavbarComponent,  RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = '03-communication';
  companyName:string = "ABC Company";


  totalFromChild = 0;
  onTotalRecieve(count:number){
    this.totalFromChild = count;
  }


}

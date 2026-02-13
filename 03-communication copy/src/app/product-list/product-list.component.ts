import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { Product } from '../product';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  // @Output() totalPrice = new EventEmitter<number>();

  // // Child local data
  // products = [
  //   { id: 1, pname: 'Product 1', price: 10 },
  //   { id: 2, pname: 'Product 2', price: 20 },
  //   { id: 3, pname: 'Product 3', price: 30 }
  // ];

  // calculateTotal(){
  //     const total = this.products.reduce((sum, product) => sum + product.price, 0);
  //     this.totalPrice.emit(total);
  // }

  constructor(private productService:ProductService){

  }

  products: Product[] = [];

  ngOnInit()
  {
    this.loadProducts();
  }

  loadProducts(){
   this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }}
  
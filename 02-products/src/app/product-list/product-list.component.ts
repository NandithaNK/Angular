import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  products = [
    { id: 1, pname: 'prOduct 1', price: 10 },
    { id: 2, pname: 'proDuct 2', price: 20 },
    { id: 3, pname: 'prodUct 3', price: 30 }
  ];

  getColor(price: number): string {
    if (price < 20) {
      return 'green';     // cheap
    } else if (price < 30) {
      return 'orange';    // medium
    } else {
      return 'red';       // expensive
    }

  }

}

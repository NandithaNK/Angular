import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../product.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css'
})
export class ProductAddComponent {
  productForm: FormGroup;

  constructor(
    private FB: FormBuilder,
    private productService: ProductService,
    private route: Router)
  {
    this.productForm = this.FB.group({
    pname: ['', [Validators.required, Validators.minLength(3)]],
    price: [null, [Validators.required, Validators.min(1)]],
     
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      return;
    }

    this.productService.addProduct(this.productForm.value).subscribe({
      next: () => {
        alert('Product added successfully');
        this.route.navigate(['/products']);
      },
      error: err => {
        console.error(err);
        alert('Error while saving product');
      }
    });
  }

}
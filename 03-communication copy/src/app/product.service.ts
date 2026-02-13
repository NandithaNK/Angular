import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Product } from "./product";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn : 'root'
})
export class ProductService {
  private readonly baseUrl = 'http://localhost:9090/api/products';
  constructor(private http: HttpClient) {}

  // GET: Fetch all products from backend
  getProducts(): Observable<Product[]> {
    console.log(" Hit service")
    console.log('Fetching all products from:', this.baseUrl);
    return this.http.get<Product[]>(this.baseUrl);
  }

  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.baseUrl, product);
  }

//   deleteProduct(id: number) {
//   return this.http.delete(`${this.baseUrl}/${id}`);
// }


//  getProductById(id: number) {
//   return this.http.get<Product>(`${this.baseUrl}/${id}`);
//  }


//  updateProduct(id: number, product: any) {
//   return this.http.put(`${this.baseUrl}/${id}`, product);
//  }

}
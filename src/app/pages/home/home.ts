import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface ProductsResponse {
  products: any[];
  total: number;
  skip: number;
  limit: number;
}

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private router = inject(Router);
  private apiUrl = 'https://dummyjson.com/products?limit=12&skip=0';
  private http = inject(HttpClient);

  products: any[] = [];

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this.http.get<ProductsResponse>(this.apiUrl).subscribe({
      next: (data) => {
        this.products = data.products;
      },
    });
  }

  goToProduct(id: number) {
    this.router.navigate(['/product', id]);
  }
}

import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  productId = this.route.snapshot.paramMap.get('id');
  private apiUrl = `https://dummyjson.com/products/${this.productId}`;

  product: any;

  ngOnInit() {
    this.getProduct();
  }

  getProduct() {
    this.http.get<any>(this.apiUrl).subscribe({
      next: (data) => {
        this.product = data;
      },
    });
  }
}

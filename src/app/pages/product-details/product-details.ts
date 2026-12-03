import { Component, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';

import { Cart as CartService } from '../../shared/cart';

@Component({
  imports: [RouterOutlet, RouterLink, NgClass, DatePipe],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  private route = inject(ActivatedRoute);
  cart = inject(CartService);
  private http = inject(HttpClient);

  productId = this.route.snapshot.paramMap.get('id');
  private apiUrl = `https://dummyjson.com/products/${this.productId}`;

  product = signal<any>(null);
  selectedImage = signal('');

  ngOnInit() {
    this.getProduct();
  }

  getProduct() {
    this.http.get<any>(this.apiUrl).subscribe({
      next: (data) => {
        this.product.set(data);
      },
    });
  }

  selectImage(image: string) {
    this.selectedImage.set(image);
  }

  saveQuantity = signal<number>(1);

  toOne() {
    this.saveQuantity.update((count) => count + 1);
  }

  toMinus() {
    if (this.saveQuantity() > 1) {
      this.saveQuantity.update((count) => count - 1);
    }
  }
}

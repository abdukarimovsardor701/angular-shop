import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { inject } from '@angular/core';
import { Cart as CartService } from '../../shared/cart';
@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  cart = inject(CartService);
  checkoutForm = new FormGroup([]);

  fullName = '';
}

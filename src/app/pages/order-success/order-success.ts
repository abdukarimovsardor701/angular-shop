import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart as CartService } from '../../shared/cart';

@Component({
  imports: [RouterLink],
  selector: 'app-order-success',
  styleUrl: './order-success.css',
  templateUrl: './order-success.html',
})
export class OrderSuccess {
  cart = inject(CartService);

  shipping = 9.99;
}

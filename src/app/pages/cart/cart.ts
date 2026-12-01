import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  checkoutForm = new FormGroup([]);
  fullName = '';
}

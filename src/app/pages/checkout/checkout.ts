import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Cart as CartService } from '../../shared/cart';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-checkout',
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout implements OnInit {
  private router = inject(Router);
  private fb = inject(FormBuilder);

  cart = inject(CartService);
  shipping = 9.99;

  checkoutForm = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', Validators.email],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^\+998\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/)],
    ],
    street: ['', Validators.required],
    city: ['', Validators.required],
    zipCode: ['', Validators.required],
    paymentMethod: ['card', Validators.required],
    cardNumber: [''],
    expiry: [''],
    cvc: [''],
  });

  ngOnInit() {
    const paymentControl = this.checkoutForm.get('paymentMethod');

    paymentControl?.valueChanges.subscribe((method) => {
      this.updateCardValidators(method);
    });

    this.updateCardValidators(paymentControl?.value);
  }

  updateCardValidators(method: string | null | undefined) {
    const cardFields = ['cardNumber', 'expiry', 'cvc'];

    cardFields.forEach((field) => {
      const control = this.checkoutForm.get(field);

      if (method === 'card') {
        control?.setValidators(Validators.required);
      } else {
        control?.clearValidators();
      }

      control?.updateValueAndValidity();
    });
  }

  onSubmit() {
    if (this.checkoutForm.valid) {
      this.router.navigate(['/order-success']);
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  }
}

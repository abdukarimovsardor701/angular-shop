import { Checkout } from './pages/checkout/checkout';
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Cart } from './pages/cart/cart';
import { OrderSuccess } from './pages/order-success/order-success';

import { ProductDetails } from './pages/product-details/product-details';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  { path: 'cart', component: Cart },
  { path: 'product/:id', component: ProductDetails },
  { path: 'checkout', component: Checkout },
  { path: 'order-success', component: OrderSuccess },
];

import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Cart } from './pages/cart/cart';
import { ProductDetails } from './pages/product-details/product-details';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  { path: 'cart', component: Cart },
  { path: 'product/:id', component: ProductDetails },
];

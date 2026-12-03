import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  products = signal<any[]>([]);

  addToCart(product: any, quantity: number) {
    const existingProduct = this.products().find((item) => item.id === product.id);

    if (existingProduct) {
      this.products.update((items) =>
        items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
        ),
      );
    } else {
      this.products.update((items) => [...items, { ...product, quantity }]);
    }
  }

  increaseQuantity(productId: number) {
    this.products.update((items) =>
      items.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  decreaseQuantity(productId: number) {
    this.products.update((items) =>
      items.map((item) =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  }

  subtotal = computed(() =>
    this.products().reduce((total, item) => total + item.price * item.quantity, 0),
  );
  removeProduct(productId: number) {
    this.products.set(this.products().filter((product) => product.id !== productId));
  }

  clearCart() {
    if (confirm('Remove all items from the cart?')) {
      this.products.set([]);
    }
  }
}

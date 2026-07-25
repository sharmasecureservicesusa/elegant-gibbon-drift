import { Injectable, afterNextRender, computed, effect, signal } from '@angular/core';
import { CartItem, Product } from '../models/product';

const CART_KEY = 'lumen_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly items = signal<CartItem[]>([]);
  readonly isOpen = signal(false);
  readonly toastMessage = signal<string | null>(null);

  readonly count = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );

  readonly total = computed(() =>
    this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );

  private toastTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    afterNextRender(() => this.loadFromStorage());
    effect(() => this.saveToStorage(this.items()));
  }

  addToCart(product: Product): void {
    this.items.update((items) => {
      const existing = items.find((i) => i.product.id === product.id);
      if (existing) {
        return items.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { product, quantity: 1 }];
    });
    this.notify(`${product.name} added to cart`);
  }

  updateQuantity(productId: number, delta: number): void {
    this.items.update((items) =>
      items
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  remove(productId: number): void {
    this.items.update((items) => items.filter((i) => i.product.id !== productId));
  }

  clear(): void {
    this.items.set([]);
  }

  openCart(): void {
    this.isOpen.set(true);
  }

  closeCart(): void {
    this.isOpen.set(false);
  }

  notify(message: string): void {
    clearTimeout(this.toastTimer);
    this.toastMessage.set(message);
    this.toastTimer = setTimeout(() => this.toastMessage.set(null), 2500);
  }

  private loadFromStorage(): void {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        this.items.set(parsed);
      }
    } catch {
      this.items.set([]);
    }
  }

  private saveToStorage(items: CartItem[]): void {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // Storage may be unavailable in private mode or restricted contexts.
    }
  }
}
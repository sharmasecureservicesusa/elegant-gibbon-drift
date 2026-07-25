import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (cart.isOpen()) {
      <div class="overlay" (click)="cart.closeCart()"></div>
      <aside class="drawer">
        <div class="drawer-header">
          <h3>Your cart ({{ cart.count() }})</h3>
          <button class="close" (click)="cart.closeCart()" aria-label="Close cart">✕</button>
        </div>

        @if (checkedOut()) {
          <div class="success">
            <span class="check">✓</span>
            <h3>Order placed!</h3>
            <p>Thank you for shopping with Lumen. We'll email you the receipt shortly.</p>
            <button (click)="closeSuccess()">Continue shopping</button>
          </div>
        } @else if (cart.items().length === 0) {
          <div class="empty">
            <p>Your cart is empty.</p>
            <button class="continue" (click)="cart.closeCart()">Continue shopping</button>
          </div>
        } @else {
          <div class="items">
            @for (item of cart.items(); track item.product.id) {
              <div class="item">
                <img [src]="item.product.image" [alt]="item.product.name" />
                <div class="info">
                  <strong>{{ item.product.name }}</strong>
                  <span class="price">{{ item.product.price | currency }}</span>
                  <div class="qty">
                    <button (click)="cart.updateQuantity(item.product.id, -1)">−</button>
                    <span>{{ item.quantity }}</span>
                    <button (click)="cart.updateQuantity(item.product.id, 1)">+</button>
                  </div>
                </div>
                <button class="remove" (click)="cart.remove(item.product.id)" aria-label="Remove item">✕</button>
              </div>
            }
          </div>
          <div class="footer">
            <div class="total">
              <span>Total</span>
              <strong>{{ cart.total() | currency }}</strong>
            </div>
            <button class="checkout" (click)="checkout()">Checkout</button>
          </div>
        }
      </aside>
    }
  `,
  styles: [`
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(31, 41, 55, 0.4);
      z-index: 90;
      animation: fade 0.25s ease;
    }
    .drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      max-width: 400px;
      background: var(--color-surface);
      z-index: 100;
      display: flex;
      flex-direction: column;
      border-radius: var(--radius-lg) 0 0 var(--radius-lg);
      animation: slide 0.3s ease;
    }
    .drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 22px 24px;
      border-bottom: 1px solid var(--color-border);
    }
    .drawer-header h3 { font-size: 1.2rem; }
    .close {
      width: 36px;
      height: 36px;
      border: none;
      border-radius: var(--radius-pill);
      background: var(--color-bg);
      color: var(--color-text);
      font-size: 0.9rem;
      transition: background 0.2s;
    }
    .close:hover { background: var(--color-border); }
    .empty, .success {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
      padding: 24px;
      text-align: center;
    }
    .empty { color: var(--color-text-muted); }
    .success h3 {
      font-size: 1.4rem;
      color: var(--color-text);
    }
    .success p {
      color: var(--color-text-muted);
      max-width: 280px;
      line-height: 1.6;
    }
    .success .check {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 64px;
      height: 64px;
      border-radius: var(--radius-pill);
      background: var(--color-primary-soft);
      color: var(--color-primary-dark);
      font-size: 1.6rem;
    }
    .continue, .success button {
      padding: 12px 24px;
      border: none;
      border-radius: var(--radius-pill);
      background: var(--color-primary);
      color: #ffffff;
      font-weight: 600;
    }
    .items {
      flex: 1;
      overflow-y: auto;
      padding: 16px 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .item {
      display: flex;
      gap: 14px;
      align-items: flex-start;
    }
    .item img {
      width: 72px;
      height: 72px;
      object-fit: cover;
      border-radius: var(--radius-sm);
    }
    .info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .info strong { font-size: 0.95rem; }
    .price {
      color: var(--color-primary-dark);
      font-weight: 600;
      font-size: 0.9rem;
    }
    .qty {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 4px;
    }
    .qty button {
      width: 28px;
      height: 28px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-pill);
      background: var(--color-surface);
      color: var(--color-text);
      font-size: 1rem;
      line-height: 1;
      transition: background 0.2s;
    }
    .qty button:hover { background: var(--color-primary-soft); }
    .qty span { font-weight: 600; min-width: 16px; text-align: center; }
    .remove {
      border: none;
      background: none;
      color: var(--color-text-muted);
      font-size: 0.85rem;
      padding: 4px;
    }
    .remove:hover { color: var(--color-text); }
    .footer {
      padding: 20px 24px 24px;
      border-top: 1px solid var(--color-border);
    }
    .total {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 14px;
      font-size: 1.05rem;
    }
    .total strong {
      font-family: var(--font-heading);
      font-size: 1.3rem;
      color: var(--color-primary-dark);
    }
    .checkout {
      width: 100%;
      padding: 15px;
      border: none;
      border-radius: var(--radius-pill);
      background: var(--color-primary);
      color: #ffffff;
      font-weight: 700;
      font-size: 1rem;
      transition: background 0.2s;
    }
    .checkout:hover { background: var(--color-primary-dark); }
    @keyframes slide {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }
    @keyframes fade {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `]
})
export class CartDrawerComponent {
  readonly cart = inject(CartService);
  readonly checkedOut = signal(false);

  checkout(): void {
    this.checkedOut.set(true);
    this.cart.clear();
  }

  closeSuccess(): void {
    this.checkedOut.set(false);
    this.cart.closeCart();
  }
}
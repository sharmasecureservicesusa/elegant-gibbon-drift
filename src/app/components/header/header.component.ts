import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="header">
      <a class="brand" href="#">Lumen<span>.</span></a>
      <nav class="nav">
        <a href="#shop">Shop</a>
        <a href="#shop">Furniture</a>
        <a href="#shop">Lighting</a>
        <a href="#shop">Decor</a>
      </nav>
      <button class="cart-btn" (click)="cart.openCart()" aria-label="Open cart">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
        Cart
        @if (cart.count() > 0) {
          <span class="badge">{{ cart.count() }}</span>
        }
      </button>
    </header>
  `,
  styles: [`
    .header {
      position: sticky;
      top: 0;
      z-index: 50;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 16px 20px;
      background: rgba(250, 249, 247, 0.88);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--color-border);
    }
    .brand {
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: 1.4rem;
      color: var(--color-text);
      text-decoration: none;
    }
    .brand span { color: var(--color-primary); }
    .nav {
      display: none;
      gap: 28px;
    }
    .nav a {
      color: var(--color-text-muted);
      text-decoration: none;
      font-weight: 500;
      font-size: 0.95rem;
      transition: color 0.2s;
    }
    .nav a:hover { color: var(--color-primary); }
    .cart-btn {
      position: relative;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border: none;
      border-radius: var(--radius-pill);
      background: var(--color-primary);
      color: #ffffff;
      font-weight: 600;
      font-size: 0.95rem;
      transition: background 0.2s, transform 0.2s;
    }
    .cart-btn:hover {
      background: var(--color-primary-dark);
      transform: translateY(-1px);
    }
    .badge {
      position: absolute;
      top: -6px;
      right: -6px;
      min-width: 22px;
      height: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 6px;
      border-radius: var(--radius-pill);
      background: var(--color-accent);
      color: #ffffff;
      font-size: 0.75rem;
      font-weight: 700;
    }
    @media (min-width: 768px) {
      .header { padding: 18px 48px; }
      .nav { display: flex; }
    }
  `]
})
export class HeaderComponent {
  readonly cart = inject(CartService);
}
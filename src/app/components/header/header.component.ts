import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="header">
      <a class="brand" href="#">Lumen<span>.</span></a>

      <nav class="nav">
        <a href="#shop" (click)="closeMenu()">Shop</a>
        <a href="#shop" (click)="closeMenu()">Furniture</a>
        <a href="#shop" (click)="closeMenu()">Lighting</a>
        <a href="#shop" (click)="closeMenu()">Decor</a>
      </nav>

      <div class="actions">
        <button class="menu-toggle" (click)="menuOpen.set(true)" aria-label="Open menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <button class="cart-btn" (click)="cart.openCart()" aria-label="Open cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <span class="cart-label">Cart</span>
          @if (cart.count() > 0) {
            <span class="badge">{{ cart.count() }}</span>
          }
        </button>
      </div>
    </header>

    @if (menuOpen()) {
      <div class="overlay" (click)="closeMenu()"></div>
      <aside class="mobile-menu">
        <div class="menu-header">
          <span class="brand">Lumen<span>.</span></span>
          <button class="close" (click)="closeMenu()" aria-label="Close menu">✕</button>
        </div>
        <nav class="menu-links">
          <a href="#shop" (click)="closeMenu()">Shop All</a>
          <a href="#shop" (click)="closeMenu()">Furniture</a>
          <a href="#shop" (click)="closeMenu()">Lighting</a>
          <a href="#shop" (click)="closeMenu()">Decor</a>
        </nav>
      </aside>
    }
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
    .actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .menu-toggle {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-pill);
      background: var(--color-surface);
      color: var(--color-text);
      transition: background 0.2s;
    }
    .menu-toggle:hover { background: var(--color-bg); }
    .cart-btn {
      position: relative;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 18px;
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
    .cart-label { display: none; }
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
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(31, 41, 55, 0.4);
      z-index: 90;
      animation: fade 0.25s ease;
    }
    .mobile-menu {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      width: 78%;
      max-width: 300px;
      background: var(--color-surface);
      z-index: 100;
      display: flex;
      flex-direction: column;
      border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
      animation: slide 0.3s ease;
    }
    .menu-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 22px 24px;
      border-bottom: 1px solid var(--color-border);
    }
    .menu-header .brand { font-size: 1.4rem; }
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
    .menu-links {
      display: flex;
      flex-direction: column;
      padding: 16px 20px;
      gap: 6px;
    }
    .menu-links a {
      padding: 14px 18px;
      border-radius: var(--radius-md);
      color: var(--color-text);
      text-decoration: none;
      font-weight: 600;
      transition: background 0.2s;
    }
    .menu-links a:hover { background: var(--color-primary-soft); color: var(--color-primary-dark); }
    @media (min-width: 768px) {
      .header { padding: 18px 48px; }
      .menu-toggle { display: none; }
      .nav { display: flex; }
      .cart-label { display: inline; }
      .cart-btn { padding: 10px 20px; }
    }
    @keyframes fade {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slide {
      from { transform: translateX(-100%); }
      to { transform: translateX(0); }
    }
  `]
})
export class HeaderComponent {
  readonly cart = inject(CartService);
  readonly menuOpen = signal(false);

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
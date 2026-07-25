import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="card">
      <div class="media" (click)="select.emit(product)">
        <img [src]="product.image" [alt]="product.name" loading="lazy" />
        @if (product.tag) {
          <span class="tag">{{ product.tag }}</span>
        }
      </div>
      <div class="body">
        <span class="category">{{ product.category }}</span>
        <h3 (click)="select.emit(product)">{{ product.name }}</h3>
        <div class="row">
          <span class="price">{{ product.price | currency }}</span>
          <button class="add" (click)="cart.addToCart(product); $event.stopPropagation()">Add +</button>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .card {
      background: var(--color-surface);
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-card);
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    .card:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow-lift);
    }
    .media {
      position: relative;
      cursor: zoom-in;
    }
    .media img {
      width: 100%;
      height: 240px;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    .card:hover .media img { transform: scale(1.04); }
    .tag {
      position: absolute;
      top: 14px;
      left: 14px;
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      background: var(--color-accent);
      color: #ffffff;
      font-size: 0.75rem;
      font-weight: 700;
    }
    .body {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 18px 20px 20px;
    }
    .category {
      color: var(--color-text-muted);
      font-size: 0.8rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    h3 {
      font-size: 1.05rem;
      font-weight: 700;
      cursor: pointer;
      transition: color 0.2s;
    }
    h3:hover { color: var(--color-primary); }
    .row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 8px;
    }
    .price {
      font-family: var(--font-heading);
      font-weight: 700;
      font-size: 1.15rem;
      color: var(--color-primary-dark);
    }
    .add {
      padding: 9px 18px;
      border: none;
      border-radius: var(--radius-pill);
      background: var(--color-primary-soft);
      color: var(--color-primary-dark);
      font-weight: 600;
      font-size: 0.9rem;
      transition: background 0.2s, color 0.2s;
    }
    .add:hover {
      background: var(--color-primary);
      color: #ffffff;
    }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() select = new EventEmitter<Product>();
  readonly cart = inject(CartService);
}
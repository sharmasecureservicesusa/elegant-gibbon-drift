import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-detail-modal',
  standalone: true,
  imports: [CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (product) {
      <div class="overlay" (click)="close.emit()"></div>
      <dialog class="modal" open>
        <button class="close" (click)="close.emit()" aria-label="Close">✕</button>
        <div class="layout">
          <div class="media">
            <img [src]="product.image" [alt]="product.name" />
            @if (product.tag) {
              <span class="tag">{{ product.tag }}</span>
            }
          </div>
          <div class="body">
            <span class="category">{{ product.category }}</span>
            <h2>{{ product.name }}</h2>
            <p class="price">{{ product.price | currency }}</p>
            <p class="description">
              Elevate your space with the {{ product.name }}. Designed with modern living in mind,
              this {{ product.category.toLowerCase() }} piece blends quality craftsmanship with timeless style.
            </p>
            <button class="add" (click)="add()">Add to cart</button>
          </div>
        </div>
      </dialog>
    }
  `,
  styles: [`
    .overlay {
      position: fixed;
      inset: 0;
      background: rgba(31, 41, 55, 0.5);
      z-index: 110;
      animation: fade 0.25s ease;
    }
    .modal {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: calc(100% - 32px);
      max-width: 760px;
      max-height: calc(100vh - 32px);
      overflow-y: auto;
      z-index: 120;
      border: none;
      border-radius: var(--radius-lg);
      background: var(--color-surface);
      padding: 0;
      margin: 0;
      animation: pop 0.3s ease;
    }
    .close {
      position: absolute;
      top: 14px;
      right: 14px;
      width: 38px;
      height: 38px;
      border: none;
      border-radius: var(--radius-pill);
      background: rgba(255, 255, 255, 0.9);
      color: var(--color-text);
      font-size: 0.95rem;
      z-index: 10;
      transition: background 0.2s;
    }
    .close:hover { background: #ffffff; }
    .layout {
      display: flex;
      flex-direction: column;
    }
    .media {
      position: relative;
    }
    .media img {
      width: 100%;
      height: 300px;
      object-fit: cover;
    }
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
      gap: 10px;
      padding: 24px;
    }
    .category {
      color: var(--color-text-muted);
      font-size: 0.8rem;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    h2 {
      font-size: clamp(1.4rem, 3vw, 1.8rem);
      line-height: 1.2;
    }
    .price {
      font-family: var(--font-heading);
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--color-primary-dark);
    }
    .description {
      color: var(--color-text-muted);
      line-height: 1.6;
    }
    .add {
      margin-top: 8px;
      padding: 14px 28px;
      border: none;
      border-radius: var(--radius-pill);
      background: var(--color-primary);
      color: #ffffff;
      font-weight: 700;
      font-size: 1rem;
      transition: background 0.2s, transform 0.2s;
    }
    .add:hover {
      background: var(--color-primary-dark);
      transform: translateY(-2px);
    }
    @media (min-width: 640px) {
      .layout { flex-direction: row; }
      .media { flex: 1; }
      .media img { height: 100%; min-height: 420px; }
      .body { flex: 1; justify-content: center; padding: 36px; }
    }
    @keyframes fade {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes pop {
      from { opacity: 0; transform: translate(-50%, -44%); }
      to { opacity: 1; transform: translate(-50%, -50%); }
    }
  `]
})
export class ProductDetailModalComponent {
  @Input({ required: true }) product!: Product;
  @Output() close = new EventEmitter<void>();

  private readonly cart = inject(CartService);

  add(): void {
    this.cart.addToCart(this.product);
    this.close.emit();
  }
}
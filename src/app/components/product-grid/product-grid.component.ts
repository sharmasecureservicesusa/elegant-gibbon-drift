import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [ProductCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="shop" class="shop">
      <div class="heading">
        <h2>Shop the collection</h2>
        <p>Handpicked pieces designed to last a lifetime.</p>
      </div>
      <div class="filters">
        @for (category of categories; track category) {
          <button
            class="chip"
            [class.active]="selected() === category"
            (click)="selected.set(category)"
          >
            {{ category }}
          </button>
        }
      </div>
      <div class="grid">
        @for (product of filtered(); track product.id) {
          <app-product-card [product]="product" />
        }
      </div>
    </section>
  `,
  styles: [`
    .shop {
      max-width: 1200px;
      margin: 0 auto;
      padding: 48px 20px 80px;
    }
    .heading {
      text-align: center;
      margin-bottom: 28px;
    }
    .heading h2 {
      font-size: clamp(1.8rem, 3.5vw, 2.4rem);
      letter-spacing: -0.02em;
      margin-bottom: 8px;
    }
    .heading p { color: var(--color-text-muted); }
    .filters {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-bottom: 36px;
    }
    .chip {
      padding: 10px 22px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-pill);
      background: var(--color-surface);
      color: var(--color-text-muted);
      font-weight: 600;
      font-size: 0.9rem;
      transition: all 0.2s;
    }
    .chip:hover { border-color: var(--color-primary); color: var(--color-primary); }
    .chip.active {
      background: var(--color-primary);
      border-color: var(--color-primary);
      color: #ffffff;
    }
    .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    @media (min-width: 600px) {
      .grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (min-width: 900px) {
      .shop { padding: 64px 48px 100px; }
      .grid { grid-template-columns: repeat(4, 1fr); }
    }
  `]
})
export class ProductGridComponent {
  private readonly productService = inject(ProductService);

  readonly categories = this.productService.getCategories();
  readonly selected = signal('All');

  readonly filtered = computed(() => {
    const category = this.selected();
    const products = this.productService.getProducts();
    return category === 'All'
      ? products
      : products.filter((p) => p.category === category);
  });
}
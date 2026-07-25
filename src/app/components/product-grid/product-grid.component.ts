import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductDetailModalComponent } from '../product-detail-modal/product-detail-modal.component';
import { Product } from '../../models/product';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [ProductCardComponent, ProductDetailModalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="shop" class="shop">
      <div class="heading">
        <h2>Shop the collection</h2>
        <p>Handpicked pieces designed to last a lifetime.</p>
      </div>

      <div class="controls">
        <div class="search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="search"
            placeholder="Search products..."
            [value]="searchQuery()"
            (input)="searchQuery.set($any($event.target).value)"
            aria-label="Search products"
          />
        </div>

        <div class="filters">
          @for (category of categories; track category) {
            <button
              class="chip"
              [class.active]="selected() === category"
              (click)="selectCategory(category)"
            >
              {{ category }}
            </button>
          }
        </div>

        <div class="sort">
          <label for="sort">Sort by</label>
          <select id="sort" [value]="sort()" (change)="sort.set($any($event.target).value)">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A-Z</option>
          </select>
        </div>
      </div>

      <div class="grid">
        @for (product of displayed(); track product.id) {
          <app-product-card
            [product]="product"
            [style.animation-delay.ms]="$index * 60"
            (select)="selectedProduct.set($event)"
          />
        }
      </div>

      @if (displayed().length === 0) {
        <div class="empty-state">
          <p>
            @if (searchQuery().trim()) {
              No products match your search.
            } @else {
              No products found in this category.
            }
          </p>
        </div>
      }
    </section>

    @if (selectedProduct(); as product) {
      <app-product-detail-modal [product]="product" (close)="selectedProduct.set(null)" />
    }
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
    .controls {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
      margin-bottom: 36px;
    }
    .search {
      position: relative;
      width: 100%;
      max-width: 320px;
    }
    .search svg {
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--color-text-muted);
      pointer-events: none;
    }
    .search input {
      width: 100%;
      padding: 11px 16px 11px 42px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-pill);
      background: var(--color-surface);
      color: var(--color-text);
      font-family: var(--font-body);
      font-size: 0.9rem;
      outline: none;
    }
    .search input:focus { border-color: var(--color-primary); }
    .filters {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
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
    .sort {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .sort label {
      color: var(--color-text-muted);
      font-size: 0.9rem;
      font-weight: 500;
    }
    .sort select {
      padding: 10px 18px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-pill);
      background: var(--color-surface);
      color: var(--color-text);
      font-family: var(--font-body);
      font-size: 0.9rem;
      font-weight: 600;
      outline: none;
      cursor: pointer;
    }
    .sort select:focus { border-color: var(--color-primary); }
    .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .grid ::ng-deep app-product-card {
      animation: rise 0.5s ease both;
    }
    .empty-state {
      text-align: center;
      padding: 40px;
      color: var(--color-text-muted);
    }
    @media (min-width: 600px) {
      .grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (min-width: 900px) {
      .shop { padding: 64px 48px 100px; }
      .controls { flex-direction: row; justify-content: space-between; align-items: center; }
      .search { max-width: 240px; }
      .grid { grid-template-columns: repeat(4, 1fr); }
    }
    @keyframes rise {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class ProductGridComponent {
  private readonly productService = inject(ProductService);

  readonly categories = this.productService.getCategories();
  readonly selected = signal('All');
  readonly sort = signal<SortOption>('featured');
  readonly searchQuery = signal('');
  readonly selectedProduct = signal<Product | null>(null);

  constructor() {
    effect(() => {
      // Re-trigger animations when displayed products change by reading the signal.
      this.displayed();
    });
  }

  readonly displayed = computed(() => {
    let products = this.productService.getProducts();
    const query = this.searchQuery().trim().toLowerCase();

    if (query) {
      products = products.filter((p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }

    if (this.selected() !== 'All') {
      products = products.filter((p) => p.category === this.selected());
    }

    const sorter: Record<SortOption, (a: Product, b: Product) => number> = {
      featured: () => 0,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      'name-asc': (a, b) => a.name.localeCompare(b.name)
    };

    return [...products].sort(sorter[this.sort()]);
  });

  selectCategory(category: string): void {
    this.selected.set(category);
    const shop = document.getElementById('shop');
    if (shop) {
      const y = shop.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }
}
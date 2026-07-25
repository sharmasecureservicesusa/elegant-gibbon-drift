import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-benefits',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="benefits">
      <div class="item">
        <span class="icon">🚚</span>
        <div>
          <strong>Free shipping</strong>
          <p>On all orders over $75</p>
        </div>
      </div>
      <div class="item">
        <span class="icon">↩️</span>
        <div>
          <strong>30-day returns</strong>
          <p>No questions asked</p>
        </div>
      </div>
      <div class="item">
        <span class="icon">🛡️</span>
        <div>
          <strong>2-year warranty</strong>
          <p>Quality you can trust</p>
        </div>
      </div>
      <div class="item">
        <span class="icon">💬</span>
        <div>
          <strong>24/7 support</strong>
          <p>We're here to help</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .benefits {
      max-width: 1200px;
      margin: 0 auto;
      padding: 8px 20px 40px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }
    .item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 20px 24px;
      background: var(--color-surface);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-card);
    }
    .icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      border-radius: var(--radius-pill);
      background: var(--color-primary-soft);
      font-size: 1.3rem;
      flex-shrink: 0;
    }
    strong {
      display: block;
      font-family: var(--font-heading);
      font-size: 0.95rem;
      margin-bottom: 2px;
    }
    p {
      color: var(--color-text-muted);
      font-size: 0.85rem;
    }
    @media (min-width: 600px) {
      .benefits { grid-template-columns: repeat(2, 1fr); }
    }
    @media (min-width: 900px) {
      .benefits {
        grid-template-columns: repeat(4, 1fr);
        padding: 8px 48px 56px;
      }
    }
  `]
})
export class BenefitsComponent {}
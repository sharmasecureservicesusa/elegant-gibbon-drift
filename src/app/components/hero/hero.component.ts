import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero">
      <div class="content">
        <span class="eyebrow">New Season · 2024 Collection</span>
        <h1>Design your space, <em>beautifully.</em></h1>
        <p>
          Curated furniture, lighting and decor crafted for modern living.
          Thoughtful pieces that bring warmth to every room.
        </p>
        <div class="actions">
          <a class="btn-primary" href="#shop">Shop the collection</a>
          <a class="btn-ghost" href="#shop">Explore new arrivals</a>
        </div>
      </div>
      <div class="visual">
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80"
          alt="Modern living room with warm interior design"
        />
        <div class="float-card">
          <strong>4.9 ★</strong>
          <span>12k+ happy homes</span>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      display: flex;
      flex-direction: column;
      gap: 40px;
      padding: 48px 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .content {
      display: flex;
      flex-direction: column;
      gap: 20px;
      animation: rise 0.7s ease both;
    }
    .eyebrow {
      align-self: flex-start;
      padding: 8px 16px;
      border-radius: var(--radius-pill);
      background: var(--color-primary-soft);
      color: var(--color-primary-dark);
      font-weight: 600;
      font-size: 0.85rem;
    }
    h1 {
      font-size: clamp(2.4rem, 5vw, 3.8rem);
      line-height: 1.1;
      letter-spacing: -0.02em;
    }
    h1 em {
      font-style: normal;
      color: var(--color-primary);
    }
    p {
      color: var(--color-text-muted);
      font-size: 1.1rem;
      line-height: 1.6;
      max-width: 480px;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 8px;
    }
    .btn-primary, .btn-ghost {
      padding: 14px 28px;
      border-radius: var(--radius-pill);
      font-weight: 600;
      text-decoration: none;
      transition: transform 0.2s, background 0.2s;
    }
    .btn-primary {
      background: var(--color-primary);
      color: #ffffff;
    }
    .btn-primary:hover {
      background: var(--color-primary-dark);
      transform: translateY(-2px);
    }
    .btn-ghost {
      background: var(--color-surface);
      color: var(--color-text);
      border: 1px solid var(--color-border);
    }
    .btn-ghost:hover { transform: translateY(-2px); }
    .visual {
      position: relative;
      animation: rise 0.7s ease 0.15s both;
    }
    .visual img {
      width: 100%;
      height: 340px;
      object-fit: cover;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lift);
    }
    .float-card {
      position: absolute;
      bottom: -16px;
      left: 20px;
      display: flex;
      flex-direction: column;
      padding: 14px 22px;
      background: var(--color-surface);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lift);
    }
    .float-card strong {
      font-family: var(--font-heading);
      font-size: 1.1rem;
      color: var(--color-accent);
    }
    .float-card span {
      color: var(--color-text-muted);
      font-size: 0.85rem;
    }
    @keyframes rise {
      from { opacity: 0; transform: translateY(24px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @media (min-width: 900px) {
      .hero {
        flex-direction: row;
        align-items: center;
        padding: 80px 48px;
      }
      .content { flex: 1; }
      .visual { flex: 1; }
      .visual img { height: 460px; }
    }
  `]
})
export class HeroComponent {}
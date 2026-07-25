import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="inner">
        <div class="brand-col">
          <span class="brand">Lumen<span class="dot">.</span></span>
          <p>Modern furniture and decor for beautiful living.</p>
        </div>
        <div class="links">
          <div class="col">
            <h4>Shop</h4>
            <a href="#shop">Furniture</a>
            <a href="#shop">Lighting</a>
            <a href="#shop">Decor</a>
          </div>
          <div class="col">
            <h4>Company</h4>
            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Careers</a>
          </div>
          <div class="col">
            <h4>Support</h4>
            <a href="#">Shipping</a>
            <a href="#">Returns</a>
            <a href="#">FAQ</a>
          </div>
        </div>
      </div>
      <p class="copy">© 2024 Lumen. All rights reserved.</p>
    </footer>
  `,
  styles: [`
    .footer {
      background: #2b2d42;
      color: #e8e9f3;
      padding: 56px 20px 24px;
    }
    .inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 40px;
    }
    .brand {
      font-family: var(--font-heading);
      font-weight: 800;
      font-size: 1.5rem;
    }
    .dot { color: var(--color-accent); }
    .brand-col p {
      margin-top: 10px;
      color: #a9abc4;
      max-width: 280px;
      line-height: 1.6;
    }
    .links {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 32px;
    }
    .col {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .col h4 {
      font-size: 0.95rem;
      margin-bottom: 4px;
    }
    .col a {
      color: #a9abc4;
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.2s;
    }
    .col a:hover { color: #ffffff; }
    .copy {
      max-width: 1200px;
      margin: 40px auto 0;
      padding-top: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      color: #a9abc4;
      font-size: 0.85rem;
      text-align: center;
    }
    @media (min-width: 768px) {
      .footer { padding: 64px 48px 24px; }
      .inner { flex-direction: row; justify-content: space-between; }
      .links { grid-template-columns: repeat(3, 1fr); gap: 64px; }
    }
  `]
})
export class FooterComponent {}
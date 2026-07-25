import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="newsletter">
      <div class="inner">
        <div class="text">
          <h2>Get 10% off your first order</h2>
          <p>Join our newsletter for exclusive drops, design tips and early access to sales.</p>
        </div>
        <form class="form" (ngSubmit)="subscribe()">
          <input
            type="email"
            name="email"
            required
            placeholder="Enter your email"
            [(ngModel)]="email"
            aria-label="Email address"
          />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  `,
  styles: [`
    .newsletter {
      padding: 0 20px 80px;
    }
    .inner {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 24px;
      padding: 40px 28px;
      background: var(--color-primary);
      border-radius: var(--radius-lg);
    }
    .text h2 {
      color: #ffffff;
      font-size: clamp(1.5rem, 3vw, 2rem);
      letter-spacing: -0.02em;
      margin-bottom: 8px;
    }
    .text p {
      color: #e0e2ff;
      line-height: 1.6;
      max-width: 440px;
    }
    .form {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    input {
      padding: 15px 22px;
      border: none;
      border-radius: var(--radius-pill);
      background: #ffffff;
      color: var(--color-text);
      font-family: var(--font-body);
      font-size: 0.95rem;
      outline: none;
    }
    input::placeholder { color: var(--color-text-muted); }
    button {
      padding: 15px 30px;
      border: none;
      border-radius: var(--radius-pill);
      background: var(--color-accent);
      color: #ffffff;
      font-weight: 700;
      font-size: 0.95rem;
      transition: transform 0.2s, filter 0.2s;
    }
    button:hover {
      transform: translateY(-2px);
      filter: brightness(1.05);
    }
    @media (min-width: 768px) {
      .newsletter { padding: 0 48px 100px; }
      .inner {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        padding: 56px 56px;
      }
      .form {
        flex-direction: row;
        min-width: 380px;
      }
      input { flex: 1; }
    }
  `]
})
export class NewsletterComponent {
  private readonly notifications = inject(NotificationService);
  email = signal('');

  subscribe(): void {
    if (this.email().trim()) {
      this.notifications.show('Thanks for subscribing! Check your inbox for 10% off.');
      this.email.set('');
    }
  }
}
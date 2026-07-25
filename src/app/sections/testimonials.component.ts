import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="testimonials">
      <div class="heading">
        <h2>Loved by thousands of homes</h2>
        <p>Real reviews from real customers.</p>
      </div>
      <div class="grid">
        @for (t of testimonials; track t.name) {
          <figure class="card">
            <div class="stars">★★★★★</div>
            <blockquote>"{{ t.quote }}"</blockquote>
            <figcaption>
              <img [src]="t.avatar" [alt]="t.name" loading="lazy" />
              <div>
                <strong>{{ t.name }}</strong>
                <span>{{ t.role }}</span>
              </div>
            </figcaption>
          </figure>
        }
      </div>
    </section>
  `,
  styles: [`
    .testimonials {
      max-width: 1200px;
      margin: 0 auto;
      padding: 24px 20px 80px;
    }
    .heading {
      text-align: center;
      margin-bottom: 36px;
    }
    .heading h2 {
      font-size: clamp(1.8rem, 3.5vw, 2.4rem);
      letter-spacing: -0.02em;
      margin-bottom: 8px;
    }
    .heading p { color: var(--color-text-muted); }
    .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .card {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 28px;
      background: var(--color-surface);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-card);
    }
    .stars {
      color: var(--color-accent);
      letter-spacing: 3px;
      font-size: 1rem;
    }
    blockquote {
      color: var(--color-text);
      line-height: 1.65;
      font-size: 0.98rem;
      flex: 1;
    }
    figcaption {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    figcaption img {
      width: 44px;
      height: 44px;
      border-radius: var(--radius-pill);
      object-fit: cover;
    }
    figcaption strong {
      display: block;
      font-size: 0.92rem;
    }
    figcaption span {
      color: var(--color-text-muted);
      font-size: 0.82rem;
    }
    @media (min-width: 900px) {
      .testimonials { padding: 24px 48px 100px; }
      .grid { grid-template-columns: repeat(3, 1fr); }
    }
  `]
})
export class TestimonialsComponent {
  readonly testimonials: Testimonial[] = [
    {
      quote: 'The Nordic Lounge Chair completely transformed my reading corner. The quality is outstanding and delivery was faster than expected.',
      name: 'Sarah Mitchell',
      role: 'Portland, OR',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
    },
    {
      quote: 'Beautiful pieces at fair prices. I furnished my whole apartment with Lumen and get compliments from every guest.',
      name: 'James Chen',
      role: 'Austin, TX',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
    },
    {
      quote: 'The pendant lights are stunning — warm, elegant, and easy to install. Customer support was wonderful too.',
      name: 'Elena Rodriguez',
      role: 'Brooklyn, NY',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80'
    }
  ];
}
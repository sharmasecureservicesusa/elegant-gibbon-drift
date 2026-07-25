import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (notifications.message(); as message) {
      <div class="toast" role="status" aria-live="polite">
        <span class="check">✓</span>
        {{ message }}
      </div>
    }
  `,
  styles: [`
    .toast {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 200;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 24px;
      background: var(--color-text);
      color: #fffdf5;
      border-radius: var(--radius-pill);
      font-weight: 500;
      font-size: 0.95rem;
      box-shadow: var(--shadow-lift);
      animation: pop 0.3s ease;
      white-space: nowrap;
    }
    .check {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 22px;
      height: 22px;
      border-radius: var(--radius-pill);
      background: var(--color-primary);
      font-size: 0.75rem;
    }
    @keyframes pop {
      from { opacity: 0; transform: translate(-50%, 12px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
  `]
})
export class ToastComponent {
  readonly notifications = inject(NotificationService);
}
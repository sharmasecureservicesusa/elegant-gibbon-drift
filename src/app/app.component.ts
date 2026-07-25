import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { BenefitsComponent } from './sections/benefits.component';
import { ProductGridComponent } from './components/product-grid/product-grid.component';
import { TestimonialsComponent } from './sections/testimonials.component';
import { NewsletterComponent } from './sections/newsletter.component';
import { CartDrawerComponent } from './components/cart-drawer/cart-drawer.component';
import { ToastComponent } from './components/toast/toast.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    BenefitsComponent,
    ProductGridComponent,
    TestimonialsComponent,
    NewsletterComponent,
    CartDrawerComponent,
    ToastComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Lumen Store';
}
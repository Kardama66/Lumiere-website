import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostBinding, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { fadeSlideIn } from '../../shared/animations';
import { setupRevealObserver } from '../../shared/observe';
import { Language, ServiceCategory } from '../../data/content';

export interface ServicesContent {
  title: string;
  subtitle: string;
  categories: ServiceCategory[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  animations: [fadeSlideIn],
  styleUrl: './services.component.scss',
  template: `
    <section id="services" class="section">
      <div class="section-header">
        <p class="label">{{ label || content.title }}</p>
        <div class="title-row">
          <h2>{{ content.title }}</h2>
          <p class="subtitle">{{ content.subtitle }}</p>
        </div>
      </div>

      <div class="categories">
        <div class="category" *ngFor="let category of content.categories">
          <div class="category-head">
            <h3>{{ category.name }}</h3>
            <span class="chip">{{ category.items.length }} {{ itemsLabel(category.items.length) }}</span>
          </div>

          <div class="services">
            <article class="card" *ngFor="let item of category.items">
              <div>
                <p class="name">{{ item.name }}</p>
                <p class="meta">{{ item.duration }}</p>
              </div>
              <p class="price">{{ item.price }}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ServicesComponent implements OnInit, OnDestroy {
  @Input({ required: true }) content!: ServicesContent;
  @Input() label = '';
  @Input() language: Language = 'pl';

  private visible = signal(false);
  private observer?: IntersectionObserver;

  constructor(private host: ElementRef<HTMLElement>) {}

  @HostBinding('@fadeSlideIn')
  get animationState(): 'visible' | 'hidden' {
    return this.visible() ? 'visible' : 'hidden';
  }

  ngOnInit(): void {
    this.observer = setupRevealObserver(this.host, () => this.visible.set(true));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  itemsLabel(count: number): string {
    if (this.language === 'pl') {
      if (count === 1) return 'zabieg';
      if (count < 5) return 'zabiegi';
      return 'zabiegów';
    }
    return count === 1 ? 'treatment' : 'treatments';
  }
}

import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostBinding, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { FaqItem } from '../../data/content';
import { fadeSlideIn } from '../../shared/animations';
import { setupRevealObserver } from '../../shared/observe';

export interface FaqContent {
  title: string;
  subtitle: string;
  items: FaqItem[];
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  animations: [fadeSlideIn],
  styleUrl: './faq.component.scss',
  template: `
    <section id="faq" class="section">
      <div class="section-header">
        <p class="label">{{ label || 'FAQ' }}</p>
        <div class="title-row">
          <h2>{{ content.title }}</h2>
          <p class="subtitle">{{ content.subtitle }}</p>
        </div>
      </div>

      <div class="accordion">
        <article
          class="item"
          *ngFor="let item of content.items; index as i"
          [class.open]="openIndex() === i"
        >
          <button type="button" class="trigger" (click)="toggle(i)">
            <span>{{ item.question }}</span>
            <span class="icon">{{ openIndex() === i ? '–' : '+' }}</span>
          </button>
          <div class="panel" [style.maxHeight]="openIndex() === i ? '200px' : '0px'">
            <p>{{ item.answer }}</p>
          </div>
        </article>
      </div>
    </section>
  `,
})
export class FaqComponent implements OnInit, OnDestroy {
  @Input({ required: true }) content!: FaqContent;
  @Input() label = 'FAQ';

  openIndex = signal<number | null>(0);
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

  toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? null : index));
  }
}

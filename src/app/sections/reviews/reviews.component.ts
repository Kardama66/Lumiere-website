import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  HostBinding,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  signal,
} from '@angular/core';
import { ReviewItem } from '../../data/content';
import { fadeSlideIn } from '../../shared/animations';
import { setupRevealObserver } from '../../shared/observe';

export interface ReviewsContent {
  title: string;
  subtitle: string;
  items: ReviewItem[];
}

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule],
  animations: [fadeSlideIn],
  styleUrl: './reviews.component.scss',
  template: `
    <section id="reviews" class="section">
      <div class="section-header">
        <p class="label">{{ label || content.title }}</p>
        <div class="title-row">
          <h2>{{ content.title }}</h2>
          <p class="subtitle">{{ content.subtitle }}</p>
        </div>
      </div>

      <div class="slider">
        <div class="track" [style.animationPlayState]="visible() ? 'running' : 'paused'">
          <article class="review" *ngFor="let review of doubled">
            <div class="row">
              <p class="name">{{ review.name }}</p>
              <span class="stars">
                <span class="icon">★</span>{{ review.rating.toFixed(1) }}
              </span>
            </div>
            <p class="text">{{ review.text }}</p>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class ReviewsComponent implements OnInit, OnDestroy, OnChanges {
  @Input({ required: true }) content!: ReviewsContent;
  @Input() label = '';

  doubled: ReviewItem[] = [];
  visible = signal(false);
  private observer?: IntersectionObserver;

  constructor(private host: ElementRef<HTMLElement>) {}

  @HostBinding('@fadeSlideIn')
  get animationState(): 'visible' | 'hidden' {
    return this.visible() ? 'visible' : 'hidden';
  }

  ngOnInit(): void {
    this.buildTrack();
    this.observer = setupRevealObserver(this.host, () => this.visible.set(true));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['content'] && this.content?.items) {
      this.buildTrack();
    }
  }

  private buildTrack(): void {
    this.doubled = [...this.content.items, ...this.content.items];
  }
}

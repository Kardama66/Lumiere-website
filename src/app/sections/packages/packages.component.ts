import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostBinding, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { fadeSlideIn } from '../../shared/animations';
import { setupRevealObserver } from '../../shared/observe';
import { PackageItem } from '../../data/content';

export interface PackagesContent {
  title: string;
  subtitle: string;
  items: PackageItem[];
  ctaLabel: string;
}

@Component({
  selector: 'app-packages',
  standalone: true,
  imports: [CommonModule],
  animations: [fadeSlideIn],
  styleUrl: './packages.component.scss',
  template: `
    <section id="packages" class="section">
      <div class="section-header">
        <p class="label">{{ label || content.title }}</p>
        <div class="title-row">
          <h2>{{ content.title }}</h2>
          <p class="subtitle">{{ content.subtitle }}</p>
        </div>
      </div>

      <div class="package-grid">
        <article class="package" *ngFor="let pack of content.items">
          <div class="head">
            <h3>{{ pack.name }}</h3>
            <p class="visits">{{ pack.visits }}</p>
          </div>
          <p class="price">{{ pack.price }}</p>
          <p class="description">{{ pack.description }}</p>
          <button type="button" class="ghost">{{ content.ctaLabel }}</button>
        </article>
      </div>
    </section>
  `,
})
export class PackagesComponent implements OnInit, OnDestroy {
  @Input({ required: true }) content!: PackagesContent;
  @Input() label = '';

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
}

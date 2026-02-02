import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostBinding, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { fadeSlideIn } from '../../shared/animations';
import { setupRevealObserver } from '../../shared/observe';

export interface AboutContent {
  title: string;
  paragraphs: string[];
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  animations: [fadeSlideIn],
  styleUrl: './about.component.scss',
  template: `
    <section id="about" class="section">
      <div class="section-header">
        <p class="label">{{ label || content.title }}</p>
        <h2>{{ content.title }}</h2>
      </div>
      <div class="grid">
        <p *ngFor="let paragraph of content.paragraphs">{{ paragraph }}</p>
      </div>
    </section>
  `,
})
export class AboutComponent implements OnInit, OnDestroy {
  @Input({ required: true }) content!: AboutContent;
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

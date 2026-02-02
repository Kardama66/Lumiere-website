import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Cta, Language } from '../../data/content';
import { heroIntro } from '../../shared/animations';

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctas: Cta[];
  note: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  animations: [heroIntro],
  styleUrl: './hero.component.scss',
  template: `
    <section id="hero" class="hero" [@heroIntro]>
      <div class="halo"></div>
      <div class="copy">
        <p class="eyebrow">{{ content.eyebrow }}</p>
        <h1>
          {{ content.title }}
        </h1>
        <p class="lead">
          {{ content.subtitle }}
        </p>

        <div class="cta">
          <button
            *ngFor="let cta of content.ctas; index as i"
            type="button"
            [class.secondary]="i === 1"
            (click)="ctaClick.emit(cta.target)"
          >
            {{ cta.label }}
          </button>
        </div>

        <p class="note">{{ content.note }}</p>
      </div>

      <div class="visual">
        <div class="card">
          <div class="metric" *ngFor="let text of metrics; index as i">
            <span>{{ (i + 1).toString().padStart(2, '0') }}</span>
            <p>{{ text }}</p>
          </div>
        </div>
        <div class="ring ring-1"></div>
        <div class="ring ring-2"></div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  @Input({ required: true }) content!: HeroContent;
  @Input() language: Language = 'pl';
  @Output() ctaClick = new EventEmitter<string>();

  get metrics(): string[] {
    return this.language === 'pl'
      ? ['Autorskie protokoły', 'Bezpieczne technologie', 'Wyjątkowe doświadczenie']
      : ['Signature protocols', 'Certified technology', 'Considered experience'];
  }
}

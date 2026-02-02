import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostBinding, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { fadeSlideIn } from '../../shared/animations';
import { setupRevealObserver } from '../../shared/observe';
import { TeamMember } from '../../data/content';

export interface TeamContent {
  title: string;
  subtitle: string;
  members: TeamMember[];
}

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule],
  animations: [fadeSlideIn],
  styleUrl: './team.component.scss',
  template: `
    <section id="team" class="section">
      <div class="section-header">
        <p class="label">{{ label || content.title }}</p>
        <div class="title-row">
          <h2>{{ content.title }}</h2>
          <p class="subtitle">{{ content.subtitle }}</p>
        </div>
      </div>

      <div class="team-grid">
        <article class="member" *ngFor="let person of content.members">
          <div class="avatar">
            <span>{{ initials(person.name) }}</span>
          </div>
          <div>
            <p class="name">{{ person.name }}</p>
            <p class="role">{{ person.role }}</p>
            <p class="bio">{{ person.bio }}</p>
          </div>
        </article>
      </div>
    </section>
  `,
})
export class TeamComponent implements OnInit, OnDestroy {
  @Input({ required: true }) content!: TeamContent;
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

  initials(name: string): string {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
}

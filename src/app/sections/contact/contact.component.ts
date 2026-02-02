import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostBinding, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactInfo } from '../../data/content';
import { fadeSlideIn } from '../../shared/animations';
import { setupRevealObserver } from '../../shared/observe';

export interface ContactContent {
  title: string;
  subtitle: string;
  info: ContactInfo;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  animations: [fadeSlideIn],
  styleUrl: './contact.component.scss',
  template: `
    <section id="contact" class="section">
      <div class="section-header">
        <p class="label">{{ label || content.title }}</p>
        <div class="title-row">
          <h2>{{ content.title }}</h2>
          <p class="subtitle">{{ content.subtitle }}</p>
        </div>
      </div>

      <div class="contact-grid">
        <div class="info">
          <div class="tile">
            <p class="label">{{ content.info.addressLabel }}</p>
            <p class="value">{{ content.info.address }}</p>
          </div>
          <div class="tile split">
            <div>
              <p class="label">{{ content.info.phoneLabel }}</p>
              <p class="value">{{ content.info.phone }}</p>
            </div>
            <div>
              <p class="label">{{ content.info.emailLabel }}</p>
              <p class="value">{{ content.info.email }}</p>
            </div>
          </div>
          <div class="tile">
            <p class="label">{{ content.info.hoursLabel }}</p>
            <p class="value">{{ content.info.hours }}</p>
          </div>
        </div>

        <form class="form" (ngSubmit)="submit()" novalidate>
          <div class="form-head">
            <h3>{{ content.info.formTitle }}</h3>
            <p>{{ content.info.formDescription }}</p>
          </div>

          <label>
            <span>{{ content.info.placeholders.name }}</span>
            <input
              type="text"
              name="name"
              [(ngModel)]="form.name"
              required
              minlength="2"
              autocomplete="name"
            />
          </label>

          <label>
            <span>{{ content.info.placeholders.email }}</span>
            <input
              type="email"
              name="email"
              [(ngModel)]="form.email"
              required
              autocomplete="email"
            />
          </label>

          <label>
            <span>{{ content.info.placeholders.message }}</span>
            <textarea
              name="message"
              rows="4"
              [(ngModel)]="form.message"
              required
            ></textarea>
          </label>

          <button type="submit">{{ content.info.placeholders.submit }}</button>
          <p class="notice" *ngIf="submitted()">{{ content.info.submittedNote }}</p>
        </form>
      </div>
    </section>
  `,
})
export class ContactComponent implements OnInit, OnDestroy {
  @Input({ required: true }) content!: ContactContent;
  @Input() label = '';

  form = {
    name: '',
    email: '',
    message: '',
  };

  submitted = signal(false);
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

  submit(): void {
    this.submitted.set(true);
    setTimeout(() => this.submitted.set(false), 2500);
    this.form = { name: '', email: '', message: '' };
  }
}

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostBinding, HostListener, Input, Output, signal } from '@angular/core';
import { Language } from '../../data/content';
import { Theme } from '../../shared/ui-state.service';

export interface NavItem {
  id: string;
  label: string;
  route?: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './navbar.component.scss',
  template: `
    <header class="nav-shell">
      <div class="brand" (click)="navigate.emit('#hero')">
        <span class="mark"></span>
        <div class="brand-text">
          <span class="brand-name">Lumière</span>
          <span class="brand-tag">Studio</span>
        </div>
      </div>

      <button class="burger" aria-label="Menu" (click)="toggleMobile()">
        <span [class.open]="mobileOpen()"></span>
      </button>

      <nav [class.open]="mobileOpen()">
        <a
          *ngFor="let item of navItems"
          [href]="item.route || '#' + item.id"
          (click)="onNavigate(item, $event)"
          [class.active]="activeSection === item.id"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="actions">
        <div class="lang-toggle" role="group" aria-label="Language toggle">
          <button
            type="button"
            [class.active]="language === 'pl'"
            (click)="languageChange.emit('pl')"
          >
            PL
          </button>
          <button
            type="button"
            [class.active]="language === 'en'"
            (click)="languageChange.emit('en')"
          >
            EN
          </button>
        </div>

        <button
          class="theme-toggle"
          type="button"
          [attr.aria-pressed]="theme === 'dark'"
          (click)="themeToggle.emit()"
        >
          <span class="thumb" [class.dark]="theme === 'dark'">
            <span class="icon">{{ theme === 'dark' ? '☾' : '☼' }}</span>
          </span>
        </button>
      </div>
    </header>
  `,
})
export class NavbarComponent {
  @Input() navItems: NavItem[] = [];
  @Input() language: Language = 'pl';
  @Input() theme: Theme = 'light';
  @Input() activeSection: string | null = null;

  @Output() navigate = new EventEmitter<string>();
  @Output() languageChange = new EventEmitter<Language>();
  @Output() themeToggle = new EventEmitter<void>();

  mobileOpen = signal(false);

  @HostBinding('class.scrolled') isScrolled = false;

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 8;
  }

  toggleMobile(): void {
    this.mobileOpen.update((v) => !v);
  }

  onNavigate(item: NavItem, event?: Event): void {
    event?.preventDefault();
    this.mobileOpen.set(false);
    if (item.route) {
      this.navigate.emit(item.route);
    } else {
      this.navigate.emit(`#${item.id}`);
    }
  }
}

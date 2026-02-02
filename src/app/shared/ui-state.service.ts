import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { CONTENT, Language, SiteContent } from '../data/content';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class UiStateService {
  private readonly doc = inject(DOCUMENT);
  private readonly storageKey = 'lumiere-preferences';

  readonly theme = signal<Theme>('light');
  readonly language = signal<Language>('pl');
  readonly content = computed<SiteContent>(() => CONTENT[this.language()]);

  constructor() {
    this.restorePreferences();

    effect(() => {
      const currentTheme = this.theme();
      this.doc.documentElement.dataset['theme'] = currentTheme;
      this.persist();
    });

    effect(() => {
      const currentLang = this.language();
      this.doc.documentElement.lang = currentLang;
      this.persist();
    });
  }

  toggleTheme(): void {
    this.theme.update((value) => (value === 'light' ? 'dark' : 'light'));
  }

  setTheme(theme: Theme): void {
    this.theme.set(theme);
  }

  setLanguage(lang: Language): void {
    this.language.set(lang);
  }

  private restorePreferences(): void {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<{ theme: Theme; language: Language }>;
      if (parsed.theme) {
        this.theme.set(parsed.theme);
      }
      if (parsed.language) {
        this.language.set(parsed.language);
      }
    } catch {
      // ignore corrupted data
    }
  }

  private persist(): void {
    try {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify({ theme: this.theme(), language: this.language() }),
      );
    } catch {
      // storage can fail silently (Safari private mode, etc.)
    }
  }
}

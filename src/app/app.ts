import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { UiStateService } from './shared/ui-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  readonly ui = inject(UiStateService);
  private readonly router = inject(Router);
  readonly content = computed(() => this.ui.content());
  readonly activeSection = signal<string | null>('hero');

  private sectionObserver?: IntersectionObserver;
  private pendingAnchor: string | null = null;
  private routerSub = this.router.events.subscribe((event) => {
    if (event instanceof NavigationEnd) {
      this.handleRouteChange(event.urlAfterRedirects);
    }
  });

  handleNavigate(target: string): void {
    if (target.startsWith('/')) {
      this.router.navigateByUrl(target);
      return;
    }

    const anchor = target.startsWith('#') ? target.slice(1) : target;
    if (this.router.url !== '/') {
      this.pendingAnchor = anchor;
      this.router.navigateByUrl('/').then(() => this.scrollToAnchor(anchor));
      return;
    }
    this.scrollToAnchor(anchor);
  }

  sectionLabel(id: string): string {
    return this.content().nav.find((item) => item.id === id)?.label ?? '';
  }

  ngAfterViewInit(): void {
    this.setupObserverIfHome();
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
    this.routerSub.unsubscribe();
  }

  private handleRouteChange(url: string): void {
    if (url.startsWith('/appointment')) {
      this.activeSection.set('appointment');
      this.sectionObserver?.disconnect();
    } else {
      this.activeSection.set('hero');
      this.setupObserverIfHome();
      if (this.pendingAnchor) {
        const anchor = this.pendingAnchor;
        this.pendingAnchor = null;
        setTimeout(() => this.scrollToAnchor(anchor), 80);
      }
    }
  }

  private scrollToAnchor(anchor: string): void {
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  private setupObserverIfHome(): void {
    if (this.router.url !== '/') {
      return;
    }

    this.sectionObserver?.disconnect();
    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.activeSection.set(entry.target.id);
          }
        });
      },
      { threshold: 0.28 },
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      this.sectionObserver?.observe(section);
    });
  }
}

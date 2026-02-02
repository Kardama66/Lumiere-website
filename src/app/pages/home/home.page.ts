import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AboutComponent } from '../../sections/about/about.component';
import { ContactComponent } from '../../sections/contact/contact.component';
import { FaqComponent } from '../../sections/faq/faq.component';
import { HeroComponent } from '../../sections/hero/hero.component';
import { PackagesComponent } from '../../sections/packages/packages.component';
import { ReviewsComponent } from '../../sections/reviews/reviews.component';
import { ServicesComponent } from '../../sections/services/services.component';
import { TeamComponent } from '../../sections/team/team.component';
import { UiStateService } from '../../shared/ui-state.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonModule,
    HeroComponent,
    AboutComponent,
    ServicesComponent,
    PackagesComponent,
    TeamComponent,
    ReviewsComponent,
    FaqComponent,
    ContactComponent,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePageComponent {
  private readonly ui = inject(UiStateService);
  private readonly router = inject(Router);
  readonly content = computed(() => this.ui.content());
  readonly language = computed(() => this.ui.language());

  handleNavigate(target: string): void {
    if (target.startsWith('/')) {
      this.router.navigateByUrl(target);
      return;
    }

    const anchor = target.startsWith('#') ? target.slice(1) : target;
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

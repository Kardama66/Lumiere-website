import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiStateService } from '../../shared/ui-state.service';
import { ServicesContent } from '../../sections/services/services.component';

interface AppointmentService {
  name: string;
  duration: string;
  price: string;
  cover: string;
}

interface CalendarDay {
  label: number;
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isPast: boolean;
}

@Component({
  selector: 'app-appointment-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment.page.html',
  styleUrl: './appointment.page.scss',
})
export class AppointmentPageComponent {
  private readonly ui = inject(UiStateService);
  readonly content = computed(() => this.ui.content());
  readonly language = computed(() => this.ui.language());

  readonly time = signal<string>('');
  readonly selectedService = signal<AppointmentService | null>(null);
  readonly note = signal<string>('');
  readonly sent = signal<boolean>(false);

  private readonly today = new Date();
  private readonly todayStart = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate());
  readonly month = signal<number>(this.today.getMonth());
  readonly year = signal<number>(this.today.getFullYear());
  readonly selectedDate = signal<Date | null>(null);

  readonly monthLabel = computed(() => {
    const monthsPl = [
      'Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec',
      'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień',
    ];
    const monthsEn = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ];
    const idx = this.month();
    return this.language() === 'pl' ? monthsPl[idx] : monthsEn[idx];
  });

  readonly days = computed<CalendarDay[]>(() => this.buildCalendar(this.year(), this.month()));

  get services(): AppointmentService[] {
    const servicesContent: ServicesContent = this.content().services as ServicesContent;
    const covers = [
      'linear-gradient(135deg, rgba(201,162,77,0.35), rgba(31,31,31,0.65))',
      'linear-gradient(135deg, rgba(31,31,31,0.7), rgba(201,162,77,0.35))',
      'linear-gradient(135deg, rgba(201,162,77,0.2), rgba(31,31,31,0.9))',
    ];

    return servicesContent.categories.flatMap((category, idx) =>
      category.items.map((item, itemIdx) => ({
        name: item.name,
        duration: item.duration,
        price: item.price,
        cover: covers[(idx + itemIdx) % covers.length],
      })),
    );
  }

  changeMonth(delta: number): void {
    const nextMonth = this.month() + delta;
    const date = new Date(this.year(), nextMonth, 1);
    this.month.set(date.getMonth());
    this.year.set(date.getFullYear());
  }

  pickDate(day: CalendarDay): void {
    if (day.isPast) {
      return;
    }
    this.selectedDate.set(day.date);
  }

  setService(service: AppointmentService): void {
    this.selectedService.set(service);
  }

  setTime(value: string): void {
    this.time.set(value);
  }

  formattedDate(): string {
    const date = this.selectedDate();
    if (!date) return this.language() === 'pl' ? '—' : '—';
    return date.toLocaleDateString(this.language() === 'pl' ? 'pl-PL' : 'en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  submit(): void {
    this.sent.set(true);
    setTimeout(() => this.sent.set(false), 3000);
  }

  private buildCalendar(year: number, month: number): CalendarDay[] {
    const firstOfMonth = new Date(year, month, 1);
    const startDay = (firstOfMonth.getDay() + 6) % 7; // Monday as first day
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const grid: CalendarDay[] = [];

    // leading days
    for (let i = startDay; i > 0; i--) {
      const date = new Date(year, month - 1, daysInPrevMonth - i + 1);
      grid.push({
        label: date.getDate(),
        date,
        isCurrentMonth: false,
        isToday: this.isToday(date),
        isPast: this.isPast(date),
      });
    }

    // current month
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      grid.push({
        label: d,
        date,
        isCurrentMonth: true,
        isToday: this.isToday(date),
        isPast: this.isPast(date),
      });
    }

    // trailing to fill 42 cells (6 weeks)
    while (grid.length < 42) {
      const nextIndex = grid.length - (startDay + daysInMonth) + 1;
      const date = new Date(year, month + 1, nextIndex);
      grid.push({
        label: date.getDate(),
        date,
        isCurrentMonth: false,
        isToday: this.isToday(date),
        isPast: this.isPast(date),
      });
    }

    return grid;
  }

  private isToday(date: Date): boolean {
    const now = this.today;
    return (
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate()
    );
  }

  private isPast(date: Date): boolean {
    return date.getTime() < this.todayStart.getTime();
  }
}

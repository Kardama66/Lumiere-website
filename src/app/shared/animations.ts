import { animate, state, style, transition, trigger } from '@angular/animations';

const easing = 'cubic-bezier(0.4, 0.1, 0.2, 1)';

export const fadeSlideIn = trigger('fadeSlideIn', [
  state(
    'hidden',
    style({
      opacity: 0,
      transform: 'translateY(32px)',
    }),
  ),
  state(
    'visible',
    style({
      opacity: 1,
      transform: 'translateY(0)',
    }),
  ),
  transition('hidden => visible', [animate(`800ms ${easing}`)]),
]);

export const heroIntro = trigger('heroIntro', [
  transition(':enter', [
    style({ opacity: 0, transform: 'translateY(24px)' }),
    animate(`900ms 120ms ${easing}`, style({ opacity: 1, transform: 'translateY(0)' })),
  ]),
]);

export const staggerList = trigger('staggerList', [
  transition(':enter', []),
]);

import { ElementRef } from '@angular/core';

export type VisibilityChange = (isVisible: boolean) => void;

export function setupRevealObserver(
  element: ElementRef<HTMLElement>,
  onChange: VisibilityChange,
  options: IntersectionObserverInit = { threshold: 0.18, rootMargin: '0px 0px -10% 0px' },
): IntersectionObserver {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        onChange(true);
        observer.unobserve(entry.target);
      }
    });
  }, options);

  observer.observe(element.nativeElement);
  return observer;
}

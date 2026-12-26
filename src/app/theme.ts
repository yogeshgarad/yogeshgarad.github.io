import { DOCUMENT, Injectable, afterNextRender, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

/** Follows the device theme until the visitor picks one, then remembers it. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  readonly theme = signal<Theme>('light');

  constructor() {
    // The site is built to static HTML, so the browser is read only after render.
    afterNextRender(() => {
      const chosen = this.document.documentElement.dataset['theme'];
      const deviceIsDark = matchMedia('(prefers-color-scheme: dark)').matches;
      this.theme.set(chosen === 'dark' || (!chosen && deviceIsDark) ? 'dark' : 'light');
    });
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.document.documentElement.dataset['theme'] = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }
}

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { profile } from '../../content/content';
import { ThemeService } from '../theme';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="name" href="#top">{{ profile.name }}</a>
    <nav aria-label="Sections">
      @for (link of links; track link.id) {
        <a [href]="'#' + link.id">{{ link.label }}</a>
      }
    </nav>
    <button type="button" (click)="theme.toggle()">
      {{ theme.theme() === 'dark' ? 'Light mode' : 'Dark mode' }}
    </button>
  `,
  styles: `
    :host {
      position: sticky;
      top: 0;
      z-index: 1;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0 28px;
      padding: 8px max(5vw, 16px, calc((100vw - 1200px) / 2));
      background: var(--brand);
      color: var(--on-brand);
    }
    a,
    button {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      white-space: nowrap;
    }
    a {
      text-decoration: none;
    }
    nav a:hover {
      text-decoration: underline;
    }
    .name {
      margin-right: auto;
      font-weight: 750;
    }
    nav {
      display: flex;
      gap: 24px;
    }
    button {
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    button:hover {
      text-decoration: underline;
      text-underline-offset: 0.2em;
    }
    @media (max-width: 760px) {
      nav {
        order: 1;
        width: 100%;
        justify-content: space-between;
        gap: 12px;
        font-size: 15px;
      }
    }
  `,
})
export class Header {
  protected readonly profile = profile;
  protected readonly theme = inject(ThemeService);
  protected readonly links = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];
}

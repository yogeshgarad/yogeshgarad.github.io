import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../content/content';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', id: 'contact', role: 'contentinfo' },
  template: `
    <h2>Contact</h2>
    <a class="email" [href]="'mailto:' + profile.email">{{ profile.email }}</a>
    <p class="links">
      <a [href]="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
      <a [href]="profile.resume" target="_blank" rel="noopener">Resume (PDF)</a>
      <span>{{ profile.location }}</span>
    </p>
  `,
  styles: `
    :host {
      display: block;
      background: var(--brand);
      color: var(--on-brand);
    }
    .email {
      display: inline-block;
      margin-block: 20px 24px;
      font-size: clamp(1.15rem, 0.6rem + 2.6vw, 2.25rem);
      font-weight: 650;
      overflow-wrap: anywhere;
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 32px;
    }
    .links > * {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
    }
  `,
})
export class Contact {
  protected readonly profile = profile;
}

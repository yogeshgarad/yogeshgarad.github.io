import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../content/content';
import { AuthDemo } from '../auth-demo/auth-demo';

@Component({
  selector: 'app-hero',
  imports: [AuthDemo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', id: 'top' },
  template: `
    <div class="intro">
      <h1>{{ profile.name }}</h1>
      <p class="title">{{ profile.title }}</p>
      <p>{{ profile.pitch }}</p>
      <div class="actions">
        <a class="button solid" [href]="profile.resume" target="_blank" rel="noopener"
          >View resume</a
        >
        <a class="button outline" href="#contact">Contact me</a>
      </div>
    </div>
    <app-auth-demo />
  `,
  styles: `
    :host {
      display: grid;
      align-items: center;
      gap: 40px clamp(32px, 6vw, 88px);
      padding-top: clamp(24px, 4vw, 56px);
      background: var(--brand);
      color: var(--on-brand);
    }
    @media (min-width: 900px) {
      :host {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      }
    }
    .intro {
      display: grid;
      gap: 18px;
      font-size: 1.15rem;
    }
    h1 {
      font-size: clamp(2.9rem, 1.6rem + 5vw, 5.25rem);
      line-height: 0.98;
    }
    .title {
      font-size: 1.35rem;
      font-weight: 650;
      line-height: 1.3;
    }
    p {
      max-width: 34ch;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 10px;
      font-size: 1rem;
    }
    .solid {
      background: #fff;
      color: #1a1214;
    }
    .outline {
      border-color: currentColor;
    }
  `,
})
export class Hero {
  protected readonly profile = profile;
}

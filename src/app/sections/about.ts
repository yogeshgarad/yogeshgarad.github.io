import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../content/content';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', id: 'about' },
  template: `
    <div class="split">
      <h2>About me</h2>
      <div class="text">
        @for (paragraph of profile.about; track $index) {
          <p>{{ paragraph }}</p>
        }
      </div>
    </div>
    <ul>
      @for (item of profile.highlights; track item.label) {
        <li>
          <strong>{{ item.value }}</strong> {{ item.label }}
        </li>
      }
    </ul>
  `,
  styles: `
    :host {
      display: block;
    }
    .text {
      display: grid;
      gap: 18px;
      font-size: 1.15rem;
    }
    p {
      max-width: 62ch;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 28px;
      margin-top: clamp(36px, 5vw, 64px);
    }
    li {
      color: var(--muted);
    }
    strong {
      display: block;
      color: var(--accent);
      font-size: clamp(2.75rem, 2rem + 3vw, 4.5rem);
      font-stretch: 115%;
      font-weight: 800;
      line-height: 1.05;
    }
  `,
})
export class About {
  protected readonly profile = profile;
}

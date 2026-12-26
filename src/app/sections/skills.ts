import { ChangeDetectionStrategy, Component } from '@angular/core';
import { skills } from '../../content/content';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', id: 'skills' },
  template: `
    <h2>Skills</h2>
    <dl>
      @for (group of skills; track group.group) {
        <div>
          <dt>{{ group.group }}</dt>
          <dd>{{ group.items.join(', ') }}</dd>
        </div>
      }
    </dl>
  `,
  styles: `
    :host {
      display: block;
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr));
      gap: 0 clamp(32px, 5vw, 72px);
      margin: clamp(28px, 4vw, 48px) 0 0;
    }
    dl > div {
      padding-block: 20px;
      border-top: 1px solid var(--line);
    }
    dt {
      font-size: 1.2rem;
      font-weight: 750;
    }
    dd {
      color: var(--muted);
    }
  `,
})
export class Skills {
  protected readonly skills = skills;
}

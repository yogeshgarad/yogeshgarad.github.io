import { ChangeDetectionStrategy, Component } from '@angular/core';
import { projects } from '../../content/content';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', id: 'projects' },
  template: `
    <h2>Projects</h2>
    @for (project of projects; track project.name) {
      <article class="split">
        <div class="head">
          <h3>{{ project.name }}</h3>
          <p class="domain">{{ project.domain }}</p>
          @if (project.link; as link) {
            <a [href]="link" target="_blank" rel="noopener">Visit {{ project.name }}</a>
          }
        </div>
        <div class="body">
          <p class="summary">{{ project.summary }}</p>
          <p><b>My role:</b> {{ project.role }}</p>
          <ul class="work">
            @for (item of project.work; track $index) {
              <li>{{ item }}</li>
            }
          </ul>
          @if (project.outcome; as outcome) {
            <p><b>Result:</b> {{ outcome }}</p>
          }
          <p class="tech">{{ project.tech.join(', ') }}</p>
        </div>
      </article>
    }
  `,
  styles: `
    :host {
      display: block;
      background: var(--panel);
    }
    article {
      padding-block: clamp(32px, 4vw, 52px);
      border-top: 2px solid var(--ink);
    }
    h2 {
      margin-bottom: clamp(28px, 4vw, 48px);
    }
    article:last-child {
      padding-bottom: 0;
    }
    .head {
      display: grid;
      gap: 8px;
      align-content: start;
    }
    h3 {
      font-size: 1.6rem;
      font-weight: 750;
    }
    .domain,
    .tech {
      color: var(--muted);
    }
    .body {
      display: grid;
      gap: 16px;
    }
    .body > p,
    li {
      max-width: 68ch;
    }
    .summary {
      font-size: 1.25rem;
      line-height: 1.4;
    }
    .work {
      display: grid;
      gap: 8px;
      padding-left: 20px;
      list-style: disc;
    }
    li::marker {
      color: var(--accent);
    }
  `,
})
export class Projects {
  protected readonly projects = projects;
}

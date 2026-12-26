import { ChangeDetectionStrategy, Component } from '@angular/core';
import { education, experience, profile } from '../../content/content';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'band', id: 'experience' },
  template: `
    <h2>Experience</h2>
    @for (job of experience; track job.company + job.start) {
      <article class="split">
        <div>
          <h3>{{ job.company }}</h3>
          <p class="muted">{{ job.start }} to {{ job.end === 'Present' ? 'present' : job.end }}</p>
          <p class="muted">{{ job.location }}</p>
        </div>
        <div>
          <p class="role">{{ job.role }}</p>
          <ul>
            @for (point of job.points; track $index) {
              <li>{{ point }}</li>
            }
          </ul>
        </div>
      </article>
    }
    <section class="split" aria-labelledby="education">
      <h3 id="education">Education</h3>
      <div class="degrees">
        @for (item of education; track item.degree) {
          <p>
            <b>{{ item.full }} ({{ item.degree }})</b><br />
            <span class="muted">{{ item.school }}, {{ item.year }}, {{ item.grade }}</span>
          </p>
        }
        <p>
          <b>Languages</b><br /><span class="muted">{{ profile.languages.join(', ') }}</span>
        </p>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
      padding-top: 0;
      scroll-margin-top: 40px;
    }
    .split {
      padding-block: clamp(28px, 4vw, 48px);
      border-top: 2px solid var(--ink);
    }
    h2 {
      margin-bottom: clamp(28px, 4vw, 48px);
    }
    .split:last-child {
      padding-bottom: 0;
    }
    h3 {
      margin-bottom: 8px;
      font-size: 1.6rem;
      font-weight: 750;
    }
    .muted {
      color: var(--muted);
    }
    .role {
      margin-bottom: 14px;
      font-size: 1.25rem;
      font-weight: 650;
      line-height: 1.35;
    }
    ul {
      display: grid;
      gap: 8px;
      padding-left: 20px;
      list-style: disc;
    }
    li {
      max-width: 68ch;
    }
    li::marker {
      color: var(--accent);
    }
    .degrees {
      display: grid;
      gap: 18px;
    }
  `,
})
export class Experience {
  protected readonly experience = experience;
  protected readonly education = education;
  protected readonly profile = profile;
}

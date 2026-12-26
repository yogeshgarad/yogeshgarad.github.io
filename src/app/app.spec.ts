import { TestBed } from '@angular/core/testing';
import { profile, projects } from '../content/content';
import { App } from './app';

describe('App', () => {
  async function render() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  }

  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset['theme'];
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it('shows the name and every project from the content files', async () => {
    const { page } = await render();
    expect(page.querySelector('h1')?.textContent).toContain(profile.name);
    expect(page.querySelectorAll('app-projects article').length).toBe(projects.length);
  });

  it('has a section for every menu link', async () => {
    const { page } = await render();
    const targets = [...page.querySelectorAll('nav a')].map((a) => a.getAttribute('href')!);
    expect(targets.length).toBeGreaterThan(0);
    for (const target of targets) expect(page.querySelector(target), target).not.toBeNull();
  });

  it('switches the theme and remembers it', async () => {
    const { fixture, page } = await render();
    const button = page.querySelector<HTMLButtonElement>('app-header button')!;
    expect(button.textContent).toContain('Dark mode');

    button.click();
    await fixture.whenStable();
    expect(button.textContent).toContain('Light mode');
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });
});

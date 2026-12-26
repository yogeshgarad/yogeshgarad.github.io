import { TestBed } from '@angular/core/testing';
import { AuthDemo } from './auth-demo';

describe('AuthDemo', () => {
  async function setup() {
    const fixture = TestBed.createComponent(AuthDemo);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    return { fixture, page, output: () => page.querySelector('output')?.textContent ?? '' };
  }

  it('changes the fields and header with the method, and hides the secret', async () => {
    const { fixture, page, output } = await setup();
    expect(page.querySelectorAll('input').length).toBe(2);

    page.querySelectorAll<HTMLButtonElement>('.methods button')[2].click();
    await fixture.whenStable();
    expect(page.querySelectorAll('input').length).toBe(1);
    expect(output()).toContain('Authorization: Bearer •');
    expect(output()).not.toContain('sample-token');
  });

  it('updates while typing and shows an error for a short secret', async () => {
    const { fixture, page, output } = await setup();
    const [username, password] = page.querySelectorAll('input');
    username.value = 'priya';
    username.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(output()).toContain('priya');

    password.value = 'abc';
    password.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(page.textContent).toContain('Use at least 8 characters.');
  });
});

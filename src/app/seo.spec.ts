import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { profile } from '../content/content';
import { addSeoTags } from './seo';

describe('addSeoTags', () => {
  it('writes the title, preview image and canonical address from profile.json', () => {
    TestBed.runInInjectionContext(addSeoTags);
    const document = TestBed.inject(DOCUMENT);

    expect(document.title).toContain(profile.name);
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      `${profile.siteUrl}social-card.png`,
    );
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      profile.siteUrl,
    );

    const person = document.querySelector('script[type="application/ld+json"]')?.textContent ?? '';
    expect(JSON.parse(person).name).toBe(profile.name);
  });
});

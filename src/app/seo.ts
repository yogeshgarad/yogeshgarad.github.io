import { DOCUMENT, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { profile } from '../content/content';

/** Writes the details that Google, LinkedIn and WhatsApp read when the site is shared. */
export function addSeoTags(): void {
  const document = inject(DOCUMENT);
  const meta = inject(Meta);
  const title = `${profile.name} | ${profile.title}`;
  const description = `${profile.pitch} Based in ${profile.location}.`;
  const image = new URL('social-card.png', profile.siteUrl).href;

  inject(Title).setTitle(title);
  meta.addTags([
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: profile.siteUrl },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: title },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]);

  const canonical = document.createElement('link');
  canonical.rel = 'canonical';
  canonical.href = profile.siteUrl;

  const person = document.createElement('script');
  person.type = 'application/ld+json';
  person.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    url: profile.siteUrl,
    sameAs: [profile.linkedin],
  }).replaceAll('<', '\\u003c');

  document.head.appendChild(canonical);
  document.head.appendChild(person);
}

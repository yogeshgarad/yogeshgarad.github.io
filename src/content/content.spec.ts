import * as content from './content';

const { profile, projects, skills, experience, education } = content;

/** Every text value in the content files, with its path. */
function texts(value: unknown, path: string): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => texts(item, `${path}.${key}`));
  }
  return [];
}

describe('content files', () => {
  const all = Object.entries({ profile, projects, skills, experience, education }).flatMap(
    ([name, value]) => texts(value, name),
  );

  it('have no empty text', () => {
    expect(all.filter(([, text]) => !text.trim())).toEqual([]);
  });

  it('do not publish an Indian mobile number', () => {
    expect(all.filter(([, text]) => /(?<!\d)[6-9]\d{4}[\s-]?\d{5}(?!\d)/.test(text))).toEqual([]);
  });

  it('use valid links', () => {
    expect(profile.siteUrl).toMatch(/^https:\/\/.+\/$/);
    expect(profile.linkedin).toMatch(/^https:\/\//);
    expect(profile.email).toMatch(/^\S+@\S+\.\S+$/);
    expect(profile.resume).toMatch(/^resume\/.+\.pdf$/);
    for (const project of projects) {
      if (project.link) expect(project.link).toMatch(/^https:\/\//);
    }
  });

  it('use each project and skill group name once', () => {
    const names = [...projects.map((p) => p.name), ...skills.map((s) => s.group)];
    expect(new Set(names).size).toBe(names.length);
  });
});

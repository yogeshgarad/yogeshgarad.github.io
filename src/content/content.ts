import educationJson from './education.json';
import experienceJson from './experience.json';
import profileJson from './profile.json';
import projectsJson from './projects.json';
import skillsJson from './skills.json';

/**
 * The shape of each content file. If a JSON file is missing a field,
 * `ng build` stops with an error instead of publishing a broken page.
 */
export interface Profile {
  /** Full address of the live site, ending with a slash. */
  siteUrl: string;
  name: string;
  title: string;
  location: string;
  pitch: string;
  about: string[];
  highlights: { value: string; label: string }[];
  email: string;
  linkedin: string;
  resume: string;
  languages: string[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Job {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  points: string[];
}

export interface Project {
  name: string;
  domain: string;
  summary: string;
  role: string;
  work: string[];
  outcome?: string;
  tech: string[];
  link?: string;
}

export interface Education {
  degree: string;
  full: string;
  school: string;
  year: string;
  grade: string;
}

export const profile: Profile = profileJson;
export const skills: SkillGroup[] = skillsJson;
export const experience: Job[] = experienceJson;
export const projects: Project[] = projectsJson;
export const education: Education[] = educationJson;

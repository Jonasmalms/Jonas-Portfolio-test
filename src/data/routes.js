import { cases } from './cases.js';
import { site } from './site.js';
import { resume } from './resume.js';

function title(page) {
  return page ? `${page} — ${site.name}` : site.title;
}

/** Absolute paths prerendered at build time (must match router). */
export function getPrerenderRoutes() {
  const caseRoutes = cases.flatMap((c) => [`/work/${c.slug}`, `/cases/${c.slug}`]);
  return ['/', '/work', '/about', '/resume', '/contact', ...caseRoutes];
}

/** Title + description for each route (injected into prerendered HTML). */
export function getRouteMeta(url) {
  const path = url.split('?')[0].replace(/\/$/, '') || '/';

  if (path === '/') {
    return { title: site.title, description: site.description };
  }
  if (path === '/work') {
    return {
      title: title('Work'),
      description:
        'Selected product design case studies — energy systems, research-led battery UX, data visualization, onboarding, and accessibility.',
    };
  }
  if (path === '/about') {
    return {
      title: title('About'),
      description:
        'Jonas Malm is a Stockholm-based product designer focused on energy systems, decision-dense flows, research, and accessibility.',
    };
  }
  if (path === '/resume') {
    return { title: title('Resume'), description: resume.summary };
  }
  if (path === '/contact') {
    return {
      title: title('Contact'),
      description: 'Contact Jonas Malm about product design roles, collaborations, and energy/UX work.',
    };
  }

  const workMatch = path.match(/^\/(?:work|cases)\/([^/]+)$/);
  if (workMatch) {
    const caseItem = cases.find((c) => c.slug === workMatch[1]);
    if (caseItem) {
      return {
        title: title(caseItem.shortTitle || caseItem.title),
        description: caseItem.summary,
      };
    }
  }

  return { title: title('Not found'), description: 'Page not found.' };
}

import { useEffect } from 'react';
import { site } from '../../data/site';

function Seo({ title, description }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${site.name}` : site.title;
    document.title = fullTitle;

    const ensureMeta = (selector, attrs) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
        document.head.appendChild(el);
      }
      return el;
    };

    const desc = description || site.description;
    ensureMeta('meta[name="description"]', { name: 'description' }).setAttribute('content', desc);
    ensureMeta('meta[property="og:title"]', { property: 'og:title' }).setAttribute('content', fullTitle);
    ensureMeta('meta[property="og:description"]', { property: 'og:description' }).setAttribute('content', desc);
  }, [title, description]);

  return null;
}

export default Seo;

import { Link } from 'react-router-dom';
import { site } from '../../data/site';

function Footer() {
  return (
    <footer className="border-t border-border bg-surface-inverse text-text-inverse">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight m-0">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm text-text-inverse-muted m-0">
            Product designer making energy and decision-dense systems understandable.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-text-inverse-muted m-0 mb-3">Navigate</p>
          <ul className="list-none m-0 p-0 space-y-2">
            {site.nav.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-text-inverse no-underline hover:text-teal-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-text-inverse-muted m-0 mb-3">Contact</p>
          <a href={`mailto:${site.email}`} className="text-sm text-text-inverse no-underline hover:text-teal-400">
            {site.email}
          </a>
          <p className="mt-6 text-xs text-text-inverse-muted m-0">
            © {new Date().getFullYear()} {site.name} · {site.location}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

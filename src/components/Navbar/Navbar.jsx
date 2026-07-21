import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { site } from '../../data/site';

function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-surface/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:m-0 focus:h-auto focus:w-auto focus:overflow-visible focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:text-text-primary focus:[clip:auto]"
      >
        Skip to content
      </a>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" aria-label="Primary">
        <Link
          to="/"
          className="font-display text-lg font-semibold tracking-tight text-text-primary no-underline"
        >
          {site.name}
        </Link>

        <ul className="hidden items-center gap-7 list-none m-0 p-0 md:flex">
          {site.nav.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `text-sm no-underline transition-colors ${
                    isActive ? 'text-text-primary font-semibold' : 'text-text-secondary hover:text-text-primary'
                  }`
                }
                end={link.to === '/'}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-border bg-surface-elevated"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className={`block h-0.5 w-5 bg-text-primary transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-5 bg-text-primary transition ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-text-primary transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-border bg-surface px-5 py-6 md:hidden">
          <ul className="flex flex-col gap-4 list-none m-0 p-0">
            {site.nav.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className="font-display text-2xl font-semibold text-text-primary no-underline"
                  end={link.to === '/'}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;

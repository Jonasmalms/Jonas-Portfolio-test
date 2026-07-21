import { Link } from 'react-router-dom';
import Seo from '../components/Seo/Seo';

function NotFound() {
  return (
    <>
      <Seo title="Not found" description="Page not found." />
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">404</p>
        <h1 className="font-display text-4xl font-semibold mt-3 m-0">This page doesn’t exist</h1>
        <p className="mt-4 text-text-secondary">
          Try the{' '}
          <Link to="/work" className="text-accent">
            work index
          </Link>{' '}
          or go{' '}
          <Link to="/" className="text-accent">
            home
          </Link>
          .
        </p>
      </div>
    </>
  );
}

export default NotFound;

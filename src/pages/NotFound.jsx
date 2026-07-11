import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div className="max-w-5xl mx-auto px-5 py-24 text-center">
            <h1 className="text-2xl font-medium text-text-primary mb-4">Page not found</h1>
            <p className="text-text-secondary mb-8">
                The page you are looking for does not exist.
            </p>
            <Link to="/" className="text-accent hover:underline">
                Back to home
            </Link>
        </div>
    );
}

export default NotFound;

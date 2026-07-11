import { Link } from 'react-router-dom';

const navLinks = [
    { label: 'Work', to: '/#work' },
    { label: 'Skills', to: '/#skills' },
    { label: 'Contact', to: '/#contact' },
];

function Navbar() {
    return (
        <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-sm border-b border-cream-300">
            <nav className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
                <Link to="/" className="text-lg font-medium text-text-primary no-underline hover:text-accent transition-colors">
                    Jonas Malm
                </Link>

                <ul className="flex gap-6 list-none m-0 p-0">
                    {navLinks.map((link) => (
                        <li key={link.to}>
                            <Link
                                to={link.to}
                                className="text-sm text-text-secondary hover:text-accent transition-colors no-underline"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;

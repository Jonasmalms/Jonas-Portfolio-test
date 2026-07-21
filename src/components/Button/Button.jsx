import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-btn-primary text-text-inverse hover:bg-btn-primary-hover border border-transparent',
  secondary:
    'bg-transparent text-text-primary border border-border hover:border-slate-700 hover:bg-btn-secondary-hover',
  ghost: 'bg-transparent text-text-primary border border-transparent hover:bg-stone-100',
  inverse:
    'bg-text-inverse text-slate-900 hover:bg-stone-100 border border-transparent',
};

function Button({ label, variant = 'primary', to, href, type = 'button', className = '', ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 px-5 py-3 text-[0.95rem] font-medium tracking-tight transition-colors duration-200 no-underline rounded-md ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {label}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {label}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {label}
    </button>
  );
}

export default Button;

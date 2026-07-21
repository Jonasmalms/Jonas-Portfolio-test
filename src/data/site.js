export const site = {
  name: 'Jonas Malm',
  role: 'Product Designer',
  location: 'Stockholm',
  // Confirm before production deploy if this address is not monitored.
  email: 'hello@jonasmalm.se',
  linkedin: 'https://www.linkedin.com/in/jonas-malm/',
  website: 'https://jonasmalm.se',
  title: 'Jonas Malm — Product Designer',
  description:
    'Product designer who makes energy, fintech, and other decision-dense systems understandable — through research, accessibility, and sharp interaction craft.',
  positioning: {
    eyebrow: 'Product Designer · Stockholm',
    headline: 'I make energy systems make sense.',
    subhead:
      'I design decision-dense products where clarity compounds: battery controls, data-heavy views, and accessible flows that turn complexity into confident action.',
  },
  nav: [
    { label: 'Home', to: '/' },
    { label: 'Work', to: '/work' },
    { label: 'About', to: '/about' },
    { label: 'Resume', to: '/resume' },
    { label: 'Contact', to: '/contact' },
  ],
  approach: [
    {
      title: 'Start from the decision',
      body: 'I map the moment a user must choose — then remove noise until the next right action is obvious.',
    },
    {
      title: 'Research that changes the roadmap',
      body: 'I treat interviews as decision instruments: wrong assumptions out, prioritized bets in.',
    },
    {
      title: 'Accessibility as product quality',
      body: 'Contrast, semantics, keyboard paths, and cognitive load are design requirements — not polish.',
    },
    {
      title: 'Ship with engineering, not at engineering',
      body: 'Component thinking, clear states, and constraints-first collaboration so handover saves time.',
    },
  ],
};

export const approachPrinciples = site.approach;

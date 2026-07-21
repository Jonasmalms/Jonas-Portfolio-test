export const site = {
  name: 'Jonas Malm',
  role: 'Product Designer (UX/UI)',
  location: 'Stockholm',
  email: 'hello@jonasmalm.se',
  linkedin: 'https://www.linkedin.com/in/jonas-malm/',
  website: 'https://www.malmdesign.se',
  title: 'Jonas Malm — Product Designer (UX/UI)',
  description:
    'Product Designer (UX/UI) focused on clear, usable, accessible experiences — research, flows, interface design, and WCAG-minded decisions. Currently at St1.',
  positioning: {
    eyebrow: 'Product Designer · UX/UI · Stockholm · Currently at St1',
    headline: 'I make complex products clear, usable, and accessible.',
    subhead:
      'End-to-end UX/UI — from research and flows to high-fidelity interface design and WCAG-minded decisions — in collaboration with developers and stakeholders.',
  },
  nav: [
    { label: 'Home', to: '/' },
    { label: 'Work', to: '/work' },
    { label: 'About', to: '/about' },
    { label: 'Resume', to: '/resume' },
    { label: 'Contact', to: '/contact' },
  ],
  /**
   * Capability pillars — honest scope, not buzzwords.
   */
  approach: [
    {
      title: 'Research & usability',
      body: 'Interviews, usability testing, and synthesis that change what we design — not research theater.',
    },
    {
      title: 'Flows → interface',
      body: 'User flows, wireframes, and high-fidelity prototypes that turn complexity into clear next actions.',
    },
    {
      title: 'Accessibility as craft',
      body: 'WCAG-minded decisions, audits, and inclusive improvements treated as product quality — not polish.',
    },
    {
      title: 'Build with the team',
      body: 'Close collaboration with developers and stakeholders so designs survive contact with real constraints.',
    },
  ],
  currentRole: {
    company: 'St1',
    title: 'UX/UI Design Specialist',
    summary:
      'I work across research, interface design, accessibility, and collaboration with developers and stakeholders on energy-transition digital products. Detailed project case studies are published when work is cleared for the portfolio.',
  },
};

export const approachPrinciples = site.approach;

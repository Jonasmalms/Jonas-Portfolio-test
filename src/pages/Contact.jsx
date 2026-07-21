import { useState } from 'react';
import Button from '../components/Button/Button';
import Reveal from '../components/Reveal/Reveal';
import Seo from '../components/Seo/Seo';
import { site } from '../data/site';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const mailto = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'someone'}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <Seo
        title="Contact"
        description="Contact Jonas Malm about product design roles, collaborations, and energy/UX work."
      />
      <section className="mx-auto max-w-3xl px-5 pb-20 pt-14 sm:pt-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent m-0">Contact</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight m-0 text-balance">
            Let’s talk about the hard problems.
          </h1>
          <p className="mt-5 text-lg text-text-secondary m-0 max-w-xl">
            Open to product design roles and collaborations where research, accessibility, and systems thinking matter.
            Prefer email — I read everything.
          </p>
          <p className="mt-4 m-0">
            <a href={`mailto:${site.email}`} className="text-accent font-medium no-underline hover:underline">
              {site.email}
            </a>
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-12">
          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              mailto();
            }}
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-border bg-surface-elevated px-4 py-3 text-text-primary outline-none focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-border bg-surface-elevated px-4 py-3 text-text-primary outline-none focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full border border-border bg-surface-elevated px-4 py-3 text-text-primary outline-none focus:border-accent resize-y"
              />
            </div>
            <Button label="Send message" type="submit" variant="primary" />
            <p className="text-sm text-text-secondary m-0">
              Opens your email client with the message ready to send. No third-party form processors.
            </p>
          </form>
        </Reveal>
      </section>
    </>
  );
}

export default Contact;

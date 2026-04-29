import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const links = [
  { id: 'about', key: 'nav.about' },
  { id: 'skills', key: 'nav.skills' },
  { id: 'experience', key: 'nav.experience' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'live-game', key: 'nav.play' },
  { id: 'repos', key: 'nav.repos' },
  { id: 'education', key: 'nav.education' },
  { id: 'contact', key: 'nav.contact' },
];

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleLang = () => {
    const next = i18n.language?.startsWith('en') ? 'es' : 'en';
    i18n.changeLanguage(next);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md bg-void/70 border-b border-edge' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-bold tracking-widest">
          <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-red bg-clip-text text-transparent">
            DM
          </span>
          <span className="ml-1 text-neutral-500">/dev</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="font-mono text-xs uppercase tracking-wider text-neutral-400 transition-colors hover:text-white"
              >
                {t(l.key)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleLang}
            className="rounded-full border border-edge px-3 py-1 font-mono text-xs uppercase tracking-wider text-neutral-300 transition-all hover:border-neon-purple hover:text-white"
            aria-label="Toggle language"
          >
            {i18n.language?.startsWith('en') ? 'EN · ES' : 'ES · EN'}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden rounded-full border border-edge px-3 py-1 font-mono text-xs uppercase text-neutral-300"
            aria-label="Menu"
          >
            {open ? '×' : '≡'}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="mx-6 mb-4 flex flex-col gap-2 rounded-2xl border border-edge bg-ink/95 p-4 md:hidden">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 font-mono text-xs uppercase tracking-wider text-neutral-300 transition-colors hover:bg-edge hover:text-white"
              >
                {t(l.key)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

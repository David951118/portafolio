import { useTranslation } from 'react-i18next';
import { Reveal } from '../components/Reveal';
import { featuredProjects } from '../data/projects';
import { ExternalIcon, GithubIcon } from '../components/Icons';

const highlightColor: Record<string, string> = {
  game: 'text-neon-magenta',
  api: 'text-neon-cyan',
  mobile: 'text-neon-blue',
  backend: 'text-neon-red',
  frontend: 'text-neon-purple',
};

export function Projects() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');

  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="section-title">{t('projects.title')}</h2>
          <p className="mt-3 max-w-2xl text-neutral-400">{t('projects.subtitle')}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <article className="neon-border group relative flex h-full flex-col overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[10px] uppercase tracking-widest ${p.highlight ? highlightColor[p.highlight] : 'text-neutral-400'}`}>
                    {p.highlight ?? 'project'} · {p.year}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    {p.role}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-300">
                  {isEn ? p.description_en : p.description_es}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <li key={s} className="chip">{s}</li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-3">
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-neutral-300 transition-colors hover:text-neon-cyan"
                  >
                    <GithubIcon size={14} /> {t('projects.viewRepo')}
                  </a>
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-neutral-300 transition-colors hover:text-neon-magenta"
                    >
                      <ExternalIcon size={14} /> {t('projects.viewDemo')}
                    </a>
                  )}
                </div>

                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 20%, rgba(124,58,237,0.25), transparent 60%), radial-gradient(circle at 80% 80%, rgba(255,51,85,0.18), transparent 60%)',
                  }}
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

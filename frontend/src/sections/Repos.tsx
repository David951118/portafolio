import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../components/Reveal';
import { useGithubRepos } from '../hooks/useGithubRepos';
import { ChevronIcon, GithubIcon, StarIcon } from '../components/Icons';

const langColor: Record<string, string> = {
  TypeScript: '#3a5cff',
  JavaScript: '#ffd166',
  PHP: '#a855f7',
  Python: '#00e5ff',
  HTML: '#ff3355',
  CSS: '#ff2bd6',
};

export function Repos() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { repos, loading, error } = useGithubRepos();

  return (
    <section id="repos" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="section-title">{t('repos.title')}</h2>
          <p className="mt-3 max-w-2xl text-neutral-400">{t('repos.subtitle')}</p>
        </Reveal>

        <div className="mt-8">
          <button
            onClick={() => setOpen((v) => !v)}
            className="btn-ghost"
            aria-expanded={open}
          >
            <ChevronIcon size={16} className={open ? 'rotate-180 transition-transform' : 'transition-transform'} />
            {open ? t('repos.hide') : t('repos.show')}
            {repos && <span className="ml-1 font-mono text-xs text-neon-purple">({repos.length})</span>}
          </button>
        </div>

        {open && (
          <div className="mt-8">
            {loading && (
              <p className="font-mono text-sm text-neutral-400">{t('repos.loading')}</p>
            )}
            {error && (
              <p className="font-mono text-sm text-neon-red">{t('repos.error')} ({error})</p>
            )}
            {repos && (
              <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {repos.map((r) => (
                  <li key={r.id}>
                    <a
                      href={r.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="neon-border block h-full p-4 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <GithubIcon size={14} className="text-neutral-400" />
                          <span className="font-mono text-sm text-white">{r.name}</span>
                        </div>
                        {r.stargazers_count > 0 && (
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-neutral-400">
                            <StarIcon size={12} />
                            {r.stargazers_count}
                          </span>
                        )}
                      </div>
                      {r.description && (
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-400">
                          {r.description}
                        </p>
                      )}
                      <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        {r.language ? (
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ background: langColor[r.language] ?? '#a855f7' }}
                            />
                            {r.language}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span>{t('repos.updated')} {new Date(r.updated_at).toISOString().slice(0, 10)}</span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

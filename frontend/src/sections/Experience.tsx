import { useTranslation } from 'react-i18next';
import { Reveal } from '../components/Reveal';
import { cv } from '../data/cv';

export function Experience() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');

  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="section-title">{t('experience.title')}</h2>
        </Reveal>

        <ol className="relative mt-12 ml-4 border-l border-edge pl-8 md:ml-0">
          {cv.experience.map((exp, i) => (
            <Reveal key={exp.company + exp.period} delay={i * 0.05}>
              <li className="relative mb-12 last:mb-0">
                <span
                  className="absolute -left-[35px] top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-neon-blue via-neon-purple to-neon-red shadow-neon-purple"
                  aria-hidden
                />
                <div className="neon-border p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">{exp.role}</h3>
                      <p className="mt-1 font-mono text-sm text-neon-cyan">{exp.company}</p>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-neutral-300">
                    {(isEn ? exp.bullets_en : exp.bullets_es).map((b, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neon-purple" aria-hidden />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

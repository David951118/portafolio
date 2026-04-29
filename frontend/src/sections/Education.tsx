import { useTranslation } from 'react-i18next';
import { Reveal } from '../components/Reveal';
import { cv } from '../data/cv';

export function Education() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');

  return (
    <section id="education" className="relative py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="section-title">{t('education.title')}</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {cv.education.map((ed, i) => (
            <Reveal key={ed.institution + ed.period} delay={i * 0.05}>
              <div className="neon-border h-full p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-neon-purple">
                  {ed.period}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {isEn ? ed.title_en : ed.title_es}
                </h3>
                <p className="mt-1 text-sm text-neutral-400">{ed.institution}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

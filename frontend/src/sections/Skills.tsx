import { useTranslation } from 'react-i18next';
import { Reveal } from '../components/Reveal';
import { cv } from '../data/cv';

export function Skills() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');

  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="section-title">{t('skills.title')}</h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cv.skills.map((group, i) => (
            <Reveal key={group.group_es} delay={i * 0.05}>
              <div className="neon-border h-full p-5">
                <h3 className="font-display text-sm uppercase tracking-widest text-neon-purple">
                  {isEn ? group.group_en : group.group_es}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="chip">{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

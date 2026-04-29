import { useTranslation } from 'react-i18next';
import { Reveal } from '../components/Reveal';
import { cv } from '../data/cv';

export function About() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');
  const summary = isEn ? cv.summary_en : cv.summary_es;

  return (
    <section id="about" className="relative py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="section-title">{t('about.title')}</h2>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <p className="text-lg leading-relaxed text-neutral-200">{summary}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid grid-cols-3 gap-4 md:grid-cols-1">
              <Stat value="5+" label={t('about.stat_years')} accent="neon-blue" />
              <Stat value="25+" label={t('about.stat_repos')} accent="neon-purple" />
              <Stat value="6" label={t('about.stat_stacks')} accent="neon-red" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label, accent }: { value: string; label: string; accent: 'neon-blue' | 'neon-purple' | 'neon-red' }) {
  const colorMap = {
    'neon-blue': 'text-neon-blue',
    'neon-purple': 'text-neon-purple',
    'neon-red': 'text-neon-red',
  } as const;
  return (
    <div className="neon-border p-4 text-center md:text-left">
      <div className={`font-display text-3xl font-bold ${colorMap[accent]}`}>{value}</div>
      <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-neutral-400">{label}</div>
    </div>
  );
}

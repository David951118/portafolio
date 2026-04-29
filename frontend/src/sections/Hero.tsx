import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowDownIcon, GithubIcon, LinkedinIcon, MailIcon } from '../components/Icons';
import { cv } from '../data/cv';

export function Hero() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');
  const title = isEn ? cv.title_en : cv.title_es;

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24"
    >
      <div className="absolute inset-0 bg-synthwave opacity-60" aria-hidden />
      <div
        className="absolute -top-32 left-1/2 h-[680px] w-[680px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)' }}
        aria-hidden
      />
      <div
        className="absolute bottom-0 right-1/3 h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #ff3355 0%, transparent 70%)' }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-edge bg-ink/60 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-neutral-300"
        >
          <span className="h-2 w-2 animate-pulse-slow rounded-full bg-neon-cyan" />
          {cv.location} · {isEn ? 'Available for work' : 'Disponible para trabajar'}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl"
        >
          <span className="block animate-glitch bg-gradient-to-r from-neon-blue via-neon-purple to-neon-red bg-clip-text text-transparent">
            David Sebastián
          </span>
          <span className="block text-white">Montes Zarama</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto mt-6 max-w-2xl font-mono text-sm uppercase tracking-[0.2em] text-neutral-400 md:text-base"
        >
          {title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-4 max-w-xl text-neutral-300"
        >
          {t('hero.tagline')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#projects" className="btn-neon">{t('hero.ctaProjects')}</a>
          <a href="#contact" className="btn-ghost">{t('hero.ctaContact')}</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-8 flex items-center justify-center gap-5 text-neutral-400"
        >
          <a href={cv.github} aria-label="GitHub" target="_blank" rel="noreferrer" className="transition-colors hover:text-neon-cyan">
            <GithubIcon size={22} />
          </a>
          <a href={cv.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer" className="transition-colors hover:text-neon-blue">
            <LinkedinIcon size={22} />
          </a>
          <a href={`mailto:${cv.email}`} aria-label="Email" className="transition-colors hover:text-neon-magenta">
            <MailIcon size={22} />
          </a>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float text-neutral-500 transition-colors hover:text-white"
        aria-label="Scroll"
      >
        <ArrowDownIcon size={28} />
      </a>
    </section>
  );
}

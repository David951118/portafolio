import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { ExternalIcon, GithubIcon } from '../components/Icons';

const LIVE_URL = 'https://strong-bonbon-1fddfe.netlify.app';
const REPO_URL = 'https://github.com/David951118/Wordle-Cyberpunk';

export function LiveGame() {
  const { t } = useTranslation();

  return (
    <section id="live-game" className="relative py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="neon-border relative overflow-hidden p-8 md:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 opacity-60"
              style={{
                background:
                  'radial-gradient(circle at 20% 0%, rgba(124,58,237,0.35), transparent 55%), radial-gradient(circle at 90% 100%, rgba(255,51,85,0.25), transparent 55%)',
              }}
            />
            <div className="absolute inset-0 -z-20 bg-synthwave opacity-30" aria-hidden />

            <div className="grid items-center gap-8 md:grid-cols-[2fr_1fr]">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-neon-magenta/40 bg-neon-magenta/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-neon-magenta">
                  <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-neon-magenta" />
                  {t('liveGame.tag')}
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
                  {t('liveGame.title')}
                </h2>
                <p className="mt-3 max-w-xl text-neutral-300">{t('liveGame.subtitle')}</p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={LIVE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-neon"
                  >
                    <ExternalIcon size={18} />
                    {t('liveGame.cta')}
                  </a>
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost"
                  >
                    <GithubIcon size={18} />
                    {t('liveGame.ctaRepo')}
                  </a>
                </div>

                <p className="mt-4 break-all font-mono text-[11px] text-neutral-500">
                  {LIVE_URL}
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto flex aspect-square w-full max-w-xs items-center justify-center"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-red opacity-20 blur-2xl" />
                <div className="grid grid-cols-5 gap-1.5">
                  {['G', 'A', 'M', 'E', '!', 'P', 'L', 'A', 'Y', '_', 'L', 'I', 'V', 'E', '·', 'D', 'E', 'P', 'L', 'O', 'Y', 'E', 'D', 'O', 'K'].map(
                    (ch, i) => {
                      const palette = ['bg-neon-blue/20', 'bg-neon-purple/30', 'bg-neon-red/20', 'bg-edge'];
                      return (
                        <motion.div
                          key={i}
                          className={`flex h-9 w-9 items-center justify-center rounded-md border border-edge font-mono text-sm font-semibold text-white ${palette[i % palette.length]}`}
                          initial={{ opacity: 0, y: 6 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: i * 0.02 }}
                        >
                          {ch}
                        </motion.div>
                      );
                    },
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { useTranslation } from 'react-i18next';
import { Reveal } from '../components/Reveal';
import { cv } from '../data/cv';
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, PinIcon } from '../components/Icons';

export function Contact() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <h2 className="section-title">{t('contact.title')}</h2>
          <p className="mt-3 text-neutral-400">{t('contact.subtitle')}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid gap-3 md:grid-cols-2">
            <ContactCard
              icon={<MailIcon size={18} />}
              label="Email"
              value={cv.email}
              href={`mailto:${cv.email}`}
            />
            <ContactCard
              icon={<PhoneIcon size={18} />}
              label="Phone"
              value={cv.phone}
              href={`tel:${cv.phone.replace(/\s/g, '')}`}
            />
            <ContactCard
              icon={<LinkedinIcon size={18} />}
              label="LinkedIn"
              value="david-sebastian-montes-zarama"
              href={cv.linkedin}
            />
            <ContactCard
              icon={<GithubIcon size={18} />}
              label="GitHub"
              value={`@${cv.githubUser}`}
              href={cv.github}
            />
            <div className="neon-border flex items-center gap-3 p-5 text-left md:col-span-2">
              <PinIcon size={18} className="text-neon-purple" />
              <span className="font-mono text-sm text-neutral-300">{cv.location}</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <a href={cv.cvPdfUrl} download className="btn-neon mt-10">
            <DownloadIcon size={18} /> {t('contact.downloadCV')}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      className="neon-border flex items-center gap-4 p-5 text-left transition-transform duration-200 hover:-translate-y-0.5"
    >
      <span className="text-neon-cyan">{icon}</span>
      <span>
        <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-500">{label}</span>
        <span className="block font-mono text-sm text-white">{value}</span>
      </span>
    </a>
  );
}

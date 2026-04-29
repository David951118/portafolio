import { useTranslation } from 'react-i18next';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-edge px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-center font-mono text-xs text-neutral-500 md:flex-row md:text-left">
        <p>© {year} David Montes · {t('footer.rights')}</p>
        <p>{t('footer.built')}</p>
      </div>
    </footer>
  );
}

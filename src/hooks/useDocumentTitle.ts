import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export function useDocumentTitle(title: string, description?: string) {
  const { lang } = useLanguage();

  useEffect(() => {
    const brand = lang === 'ar' ? 'بيكولوجي' : 'BAKEOLOGY';
    const defaultFull =
      lang === 'ar'
        ? 'بيكولوجي — مخبز حرفي · برانش · فيينوازري'
        : 'BAKEOLOGY — Artisan Bakery · Brunch · Viennoiserie';
    document.title = title ? `${title} | ${brand}` : defaultFull;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
    }
  }, [title, description, lang]);
}

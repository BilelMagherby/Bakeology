import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../../assets/BrandMark';
import { useLanguage } from '../../context/LanguageContext';
import { COPY } from '../../data/translations';

export const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <footer className="border-t border-caramel/20 bg-ivory-warm text-espresso">
      <div className="container-editorial py-12 lg:py-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link to="/" className="inline-flex items-center" aria-label="BAKEOLOGY Home">
              <BrandLogo layout="stacked" className="h-20 w-auto sm:h-24" />
            </Link>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-caramel">
              {t.footer.tagline}
            </p>
          </div>

          <nav
            className="flex flex-wrap gap-x-7 gap-y-3 text-xs font-semibold uppercase tracking-[0.18em] text-espresso/85"
            aria-label="Footer navigation"
          >
            <Link to="/" className="transition-colors hover:text-caramel">
              {t.nav.home}
            </Link>
            <Link to="/our-story" className="transition-colors hover:text-caramel">
              {t.nav.ourStory}
            </Link>
            <Link to="/bakery" className="transition-colors hover:text-caramel">
              {t.nav.bakery}
            </Link>
            <Link to="/collections" className="transition-colors hover:text-caramel">
              {t.nav.collections}
            </Link>
            <Link to="/occasions" className="transition-colors hover:text-caramel">
              {t.nav.occasions}
            </Link>
            <Link to="/our-standard" className="transition-colors hover:text-caramel">
              {t.nav.standard}
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-caramel/15 pt-6 text-xs text-espresso-muted sm:flex-row sm:items-center">
          <p>{t.footer.editionNote}</p>
          <p className="uppercase tracking-[0.2em]">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

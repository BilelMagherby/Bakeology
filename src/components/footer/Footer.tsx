import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../../assets/BrandMark';
import { useLanguage } from '../../context/LanguageContext';
import { COPY } from '../../data/translations';
import { SOCIAL_CHANNELS } from '../contact/socialChannels';

const FOOTER_EXTRA = {
  en: {
    brandNote:
      'An artisanal bakery and café crafted around unhurried mornings, French viennoiserie, natural sourdough, and thoughtful hospitality.',
    exploreTitle: 'Explore',
    craftTitle: 'Our Craft',
    craftItems: [
      'Fresh Daily Viennoiserie & Pastries',
      'Naturally Leavened Artisan Sourdough',
      'Brunch Tables & Specialty Coffee',
      'Bespoke Catering & Signature Gifting',
    ],
    followTitle: 'Follow Bakeology',
    followNote: 'Daily bakes, seasonal editions, and behind-the-counter moments.',
  },
  ar: {
    brandNote:
      'مخبز ومقهى حرفي يجمع بين الصباحات الهادئة، والفيينوازري الفرنسي، وخبز الساوردو الطبيعي، وكرم الضيافة المتقنة.',
    exploreTitle: 'اكتشف',
    craftTitle: 'حرفيتنا اليومية',
    craftItems: [
      'فيينوازري ومعجنات تُخبز طازجة يومياً',
      'خبز الساوردو الحرفي بالتخمير الطبيعي',
      'موائد البرانش والقهوة المختصة',
      'الضيافة الخاصة والهدايا المختارة',
    ],
    followTitle: 'تابع بيكولوجي',
    followNote: 'مخبوزاتنا اليومية، الإصدارات الموسمية، ولحظات من خلف الركن.',
  },
};

export const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const extra = FOOTER_EXTRA[lang];

  return (
    <footer className="border-t border-caramel/20 bg-ivory-warm text-espresso">
      <div className="container-editorial py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Column 1: Brand Identity & Essence */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center" aria-label="BAKEOLOGY Home">
              <BrandLogo layout="stacked" className="h-16 w-auto sm:h-20 lg:h-24" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-[1.85] text-espresso-soft">
              {extra.brandNote}
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
              {t.footer.tagline}
            </p>
          </div>

          {/* Column 2: Explore Navigation */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
              {extra.exploreTitle}
            </p>
            <nav
              className="mt-4 flex flex-col gap-2.5 text-sm font-medium text-espresso/85"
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

          {/* Column 3: Craft Highlights */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
              {extra.craftTitle}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-espresso-soft">
              {extra.craftItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-caramel-gold"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Official Social Media Channels */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
              {extra.followTitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-espresso-soft">
              {extra.followNote}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5" aria-label="Bakeology social media">
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${lang === 'ar' ? channel.arName : channel.name} (${channel.handle})`}
                  title={`${lang === 'ar' ? channel.arName : channel.name} · ${channel.handle}`}
                  className="flex h-10 w-10 items-center justify-center border border-caramel/25 bg-ivory text-espresso transition-all duration-300 hover:-translate-y-0.5 hover:border-caramel-gold hover:bg-espresso hover:text-caramel-gold"
                >
                  {channel.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-caramel/15 pt-6 text-sm text-espresso-muted sm:flex-row sm:items-center">
          <p>{t.footer.editionNote}</p>
          <p className="text-xs uppercase tracking-[0.2em]">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

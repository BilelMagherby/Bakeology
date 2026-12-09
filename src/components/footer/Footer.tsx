import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../../assets/BrandMark';
import { useLanguage } from '../../context/LanguageContext';
import { COPY } from '../../data/translations';
import { SOCIAL_CHANNELS } from '../contact/socialChannels';

export const Footer: React.FC = () => {
  const { lang } = useLanguage();
  const t = COPY[lang];

  const links = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.ourStory, to: '/our-story' },
    { label: t.nav.bakery, to: '/bakery' },
    { label: t.nav.collections, to: '/collections' },
    { label: t.nav.occasions, to: '/occasions' },
    { label: t.nav.standard, to: '/our-standard' },
  ];

  return (
    <footer className="border-t border-brand-mauve/40 bg-brand-dustyPurple text-brand-white">
      <div className="container-editorial py-7 lg:py-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          {/* Left: Brand Logo & Tagline */}
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-3 focus:outline-none"
            aria-label="BAKEOLOGY Home"
          >
            <BrandLogo
              layout="horizontal"
              variant="light"
              className="h-9 w-auto sm:h-10"
            />
          </Link>

          {/* Center: Horizontal Navigation Links with Subtle Hairlines */}
          <nav
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-brand-white/90 sm:text-sm"
            aria-label="Footer navigation"
          >
            {links.map((link, idx) => (
              <React.Fragment key={link.to}>
                <Link
                  to={link.to}
                  className="transition-colors hover:text-brand-softPink"
                >
                  {link.label}
                </Link>
                {idx < links.length - 1 && (
                  <span className="hidden text-brand-white/35 sm:inline" aria-hidden="true">
                    |
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* Right: Social Icons + Edition Copyright */}
          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Bakeology social media">
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${lang === 'ar' ? channel.arName : channel.name} (${channel.handle})`}
                  title={`${lang === 'ar' ? channel.arName : channel.name} · ${channel.handle}`}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-white/15 text-brand-white transition-colors duration-300 hover:bg-brand-softPink hover:text-brand-black"
                >
                  <span className="scale-75">{channel.icon}</span>
                </a>
              ))}
            </div>
            <p className="text-xs text-brand-white/85">{t.footer.editionNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

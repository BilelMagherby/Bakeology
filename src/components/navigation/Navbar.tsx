import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Croissant, Menu, X } from 'lucide-react';
import { BrandLogo } from '../../assets/BrandMark';
import { useLanguage } from '../../context/LanguageContext';
import { COPY } from '../../data/translations';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { lang, setLang } = useLanguage();
  const t = COPY[lang].nav;

  const NAV_LINKS = [
    { label: t.home, to: '/' },
    { label: t.ourStory, to: '/our-story' },
    { label: t.bakery, to: '/bakery' },
    { label: t.collections, to: '/collections' },
    { label: t.occasions, to: '/occasions' },
    { label: t.standard, to: '/our-standard' },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className="relative z-40 border-b border-brand-white/25 text-brand-white shadow-subtle"
      style={{
        background: 'linear-gradient(135deg, #8670B0 0%, #997895 50%, #E88FA8 100%)',
      }}
    >
      <div className="container-editorial flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex shrink-0 items-center focus:outline-none"
          aria-label="BAKEOLOGY Home"
        >
          <BrandLogo
            layout="horizontal"
            variant="light"
            className="h-9 w-auto sm:h-10 lg:h-11"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-7 2xl:gap-9" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-1 font-semibold transition-colors ${
                  lang === 'ar'
                    ? 'text-base xl:text-[1.0625rem]'
                    : 'text-xs uppercase tracking-[0.15em] xl:text-[0.8125rem] xl:tracking-[0.17em]'
                } ${
                  isActive
                    ? 'text-brand-white'
                    : 'text-brand-white/85 hover:text-brand-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-brand-white" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Compact Croissant-Themed EN / AR Switcher + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="inline-flex items-center gap-0.5 rounded-full border border-brand-dustyPink/60 bg-brand-white p-0.5 shadow-[inset_0_1px_2px_rgba(28,28,26,0.08)]"
            role="group"
            aria-label="Language switcher"
          >
            <span
              className="hidden h-6 w-6 items-center justify-center rounded-full bg-brand-roseBeige/50 text-brand-dustyPurple sm:inline-flex"
              aria-hidden="true"
            >
              <Croissant className="h-3 w-3" strokeWidth={1.8} />
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                lang === 'en'
                  ? 'bg-gradient-brand-primary text-brand-black shadow-sm'
                  : 'text-brand-black/75 hover:text-brand-dustyPink'
              }`}
              aria-pressed={lang === 'en'}
              aria-label="Switch to English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ar')}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                lang === 'ar'
                  ? 'bg-gradient-brand-primary text-brand-black shadow-sm'
                  : 'text-brand-black/75 hover:text-brand-dustyPink'
              }`}
              aria-pressed={lang === 'ar'}
              aria-label="Switch to Arabic"
            >
              AR
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 text-brand-white lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-brand-dustyPurple/20 bg-brand-white/95 px-5 py-6 backdrop-blur-md sm:top-20 sm:px-8 sm:py-8 lg:hidden">
          <nav className="flex flex-col divide-y divide-caramel/15" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-3.5 font-serif text-xl transition-colors sm:py-4 sm:text-2xl ${
                    isActive
                      ? 'font-semibold text-caramel'
                      : 'text-espresso/85 hover:text-caramel'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

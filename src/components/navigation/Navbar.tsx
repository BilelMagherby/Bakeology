import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Croissant, Menu, X } from 'lucide-react';
import { BrandLogo } from '../../assets/BrandMark';
import { useLanguage } from '../../context/LanguageContext';
import { COPY } from '../../data/translations';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      className={`sticky top-0 z-40 border-b border-caramel/20 bg-ivory-warm text-espresso transition-shadow duration-300 ${
        scrolled ? 'shadow-editorial' : ''
      }`}
    >
      <div className="container-editorial flex h-20 items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex shrink-0 items-center focus:outline-none"
          aria-label="BAKEOLOGY Home"
        >
          <BrandLogo layout="horizontal" className="h-10 w-auto sm:h-11" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 font-semibold transition-colors ${
                  lang === 'ar'
                    ? 'text-base xl:text-[17px]'
                    : 'text-[11px] uppercase tracking-[0.19em]'
                } ${
                  isActive
                    ? 'text-caramel'
                    : 'text-espresso/80 hover:text-caramel'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-caramel" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Compact Croissant-Themed EN / AR Switcher + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="inline-flex items-center gap-0.5 rounded-full border border-caramel-gold/60 bg-ivory p-0.5 shadow-[inset_0_1px_2px_rgba(74,48,38,0.08)]"
            role="group"
            aria-label="Language switcher"
          >
            <span
              className="hidden h-6 w-6 items-center justify-center rounded-full bg-ivory-warm text-caramel sm:inline-flex"
              aria-hidden="true"
            >
              <Croissant className="h-3 w-3" strokeWidth={1.8} />
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-caramel-gold to-caramel text-ivory shadow-sm'
                  : 'text-espresso/75 hover:text-caramel'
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
                  ? 'bg-gradient-to-r from-caramel to-caramel-gold text-ivory shadow-sm'
                  : 'text-espresso/75 hover:text-caramel'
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
            className="p-2 text-espresso lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto border-t border-caramel/20 bg-ivory-warm px-6 py-8 lg:hidden">
          <nav className="flex flex-col divide-y divide-caramel/15" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-4 font-serif text-2xl transition-colors ${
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

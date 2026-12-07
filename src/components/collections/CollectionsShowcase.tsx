import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../../data/collections';
import { COPY } from '../../data/translations';
import { useLanguage } from '../../context/LanguageContext';
import { EditorialImage } from '../common/EditorialImage';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Interactive "moments of the day" menu showcase:
 * numbered collection index on the left, crossfading photograph on the right.
 */
export const CollectionsShowcase: React.FC = () => {
  const [active, setActive] = useState(0);
  const { lang } = useLanguage();
  const localizedItems = COPY[lang].collectionsPage.items;
  const current = COLLECTIONS[active];
  const currentText = localizedItems[current.id] ?? current;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Photograph stage */}
      <div className="lg:order-2 lg:col-span-7">
        <div className="lg:sticky lg:top-28">
          <Link
            to={`/collections#${current.id}`}
            className="group relative block aspect-[4/3] w-full overflow-hidden bg-ivory-deep shadow-editorial lg:aspect-[5/4.4]"
            aria-label={`Explore ${current.title}`}
          >
            {COLLECTIONS.map((collection, idx) => (
              <div
                key={collection.id}
                className="absolute inset-0 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  opacity: idx === active ? 1 : 0,
                  transform: idx === active ? 'scale(1)' : 'scale(1.04)',
                }}
                aria-hidden={idx !== active}
              >
                <EditorialImage asset={collection.image} className="h-full w-full" />
              </div>
            ))}

            {/* Soft lower vignette for the caption */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-espresso-deep/45 to-transparent"
              aria-hidden="true"
            />

            {/* Counter */}
            <div className="absolute right-5 top-5 bg-ivory/95 px-3.5 py-1.5 font-serif text-sm tracking-[0.2em] text-caramel backdrop-blur-sm">
              {pad(active + 1)} <span className="text-espresso-muted">/ {pad(COLLECTIONS.length)}</span>
            </div>

            {/* Caption card */}
            <div className="absolute inset-x-4 bottom-4 border-t-2 border-caramel-gold bg-ivory/95 p-5 backdrop-blur-sm sm:inset-x-6 sm:bottom-6 sm:p-7">
              <div key={current.id} className="animate-caption-in">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-2xl font-medium text-caramel sm:text-3xl">
                    {currentText.title}
                  </h3>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-caramel-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-espresso-soft">
                  {currentText.description}
                </p>
              </div>
            </div>
          </Link>

          {/* Progress segments */}
          <div className="mt-5 flex gap-2" aria-hidden="true">
            {COLLECTIONS.map((collection, idx) => (
              <span
                key={collection.id}
                className={`h-[3px] flex-1 transition-colors duration-500 ${
                  idx === active ? 'bg-caramel-gold' : 'bg-caramel/15'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Numbered collection index */}
      <ol className="border-t border-caramel/20 lg:order-1 lg:col-span-5">
        {COLLECTIONS.map((collection, idx) => {
          const isActive = idx === active;
          const itemText = localizedItems[collection.id] ?? collection;
          return (
            <li key={collection.id} className="border-b border-caramel/20">
              <button
                type="button"
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                onClick={() => setActive(idx)}
                aria-expanded={isActive}
                className="group relative flex w-full items-baseline gap-5 py-5 text-left sm:py-6"
              >
                {/* Gold indicator bar */}
                <span
                  className={`absolute left-0 top-0 h-[2px] bg-caramel-gold transition-all duration-500 ease-out ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`w-8 shrink-0 font-serif text-lg tabular-nums transition-colors duration-300 ${
                    isActive ? 'text-caramel-gold' : 'text-espresso-muted/60'
                  }`}
                >
                  {pad(idx + 1)}
                </span>
                <span className="flex-1">
                  <span
                    className={`block font-serif text-2xl font-medium leading-snug transition-all duration-300 sm:text-[1.75rem] ${
                      isActive
                        ? 'translate-x-1 text-caramel'
                        : 'text-espresso/75 group-hover:text-espresso'
                    }`}
                  >
                    {itemText.title}
                  </span>
                </span>
                <ArrowRight
                  className={`h-4 w-4 shrink-0 self-center transition-all duration-300 ${
                    isActive
                      ? 'translate-x-0 text-caramel opacity-100'
                      : '-translate-x-2 text-espresso-muted opacity-0'
                  }`}
                />
              </button>

              {/* Expanding description */}
              <div
                className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-6 pl-[3.25rem] pr-6">
                    <p className="text-sm leading-relaxed text-espresso-soft">
                      {itemText.description}
                    </p>
                    <Link
                      to={`/collections#${collection.id}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-olive-deep transition-colors hover:text-caramel"
                    >
                      {lang === 'ar' ? 'اكتشف' : 'Discover'}
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

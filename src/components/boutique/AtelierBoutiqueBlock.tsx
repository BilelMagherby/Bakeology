import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  BOUTIQUE_PRODUCTS,
  BOUTIQUE_TABS,
  BoutiqueMoment,
  BoutiqueProduct,
} from '../../data/boutiqueProducts';
import {
  BOUTIQUE_PRODUCTS_AR,
  BOUTIQUE_TABS_AR,
  BOUTIQUE_UI_AR,
} from '../../data/boutiqueTranslations';
import { EditorialImage } from '../common/EditorialImage';
import { Reveal } from '../common/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import { COPY } from '../../data/translations';

interface BasketEntry {
  key: string;
  productId: string;
  name: string;
  frenchName: string;
  optionLabel: string;
  unitPrice: number;
  quantity: number;
  image: BoutiqueProduct['image'];
}

const STORAGE_KEY = 'bakeology_atelier_basket_v1';
const FREE_DELIVERY_SAR = 180;
const PAGE_SIZE = 4;

const pad = (n: number) => String(n).padStart(2, '0');

export const AtelierBoutiqueBlock: React.FC = () => {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const t = COPY[lang].boutiqueBlock;

  const formatSar = (n: number) =>
    isAr ? `${n.toFixed(0)} ${BOUTIQUE_UI_AR.currency}` : `SAR ${n.toFixed(0)}`;

  const getLoc = (product: BoutiqueProduct) => {
    const ar = isAr ? BOUTIQUE_PRODUCTS_AR[product.id] : undefined;
    return {
      name: ar?.name ?? product.name,
      momentLabel: ar?.momentLabel ?? product.momentLabel,
      badge: ar?.badge ?? product.badge,
      batchNote: ar?.batchNote ?? product.batchNote,
      description: ar?.description ?? product.description,
      tastingNote: ar?.tastingNote ?? product.tastingNote,
      ingredients: ar?.ingredients ?? product.ingredients,
      allergens: ar?.allergens ?? product.allergens,
      optionLabel: (idx: number) =>
        ar?.options[idx] ?? product.options[idx]?.label ?? '',
    };
  };

  const [activeMoment, setActiveMoment] = useState<BoutiqueMoment>('all');
  const [pageIndex, setPageIndex] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<Record<string, number>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<BoutiqueProduct | null>(null);
  const [quickViewQty, setQuickViewQty] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [simulatedRef, setSimulatedRef] = useState<string | null>(null);

  const [basket, setBasket] = useState<BasketEntry[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BasketEntry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(basket));
    } catch {
      // Ignore storage errors
    }
  }, [basket]);

  useEffect(() => {
    setPageIndex(0);
  }, [activeMoment]);

  useEffect(() => {
    if (drawerOpen || quickViewProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, quickViewProduct]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setQuickViewProduct(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeMoment === 'all') return BOUTIQUE_PRODUCTS;
    return BOUTIQUE_PRODUCTS.filter((p) => p.moment === activeMoment);
  }, [activeMoment]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(pageIndex, totalPages - 1);
  const visibleShelfProducts = filteredProducts.slice(
    safePage * PAGE_SIZE,
    safePage * PAGE_SIZE + PAGE_SIZE
  );

  // 3 featured horizontal spotlight cards (always 3 curated highlights)
  const spotlightCards = useMemo(() => BOUTIQUE_PRODUCTS.slice(0, 3), []);

  const getOptionFor = (product: BoutiqueProduct) => {
    const idx = selectedOptionIdx[product.id] ?? 0;
    return product.options[idx] ?? product.options[0];
  };

  const getPriceFor = (product: BoutiqueProduct) =>
    product.basePrice + (getOptionFor(product)?.priceDelta ?? 0);

  const addToBasket = (product: BoutiqueProduct, quantity = 1) => {
    const optIdx = selectedOptionIdx[product.id] ?? 0;
    const option = product.options[optIdx] ?? product.options[0];
    const loc = getLoc(product);
    const unitPrice = product.basePrice + option.priceDelta;
    const key = `${product.id}__${option.label}`;

    setSimulatedRef(null);
    setBasket((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: loc.name,
          frenchName: product.frenchName,
          optionLabel: loc.optionLabel(optIdx),
          unitPrice,
          quantity,
          image: product.image,
        },
      ];
    });

    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1600);
  };

  const updateQty = (key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setBasket((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setBasket((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item))
    );
  };

  const totalItems = useMemo(
    () => basket.reduce((sum, item) => sum + item.quantity, 0),
    [basket]
  );

  const subtotal = useMemo(
    () => basket.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [basket]
  );

  const freeRemaining = Math.max(0, FREE_DELIVERY_SAR - subtotal);
  const freeProgress = Math.min(100, (subtotal / FREE_DELIVERY_SAR) * 100);

  const handleSimulateReserve = () => {
    if (basket.length === 0) return;
    const code = `BKL-${Math.floor(10000 + Math.random() * 90000)}`;
    setSimulatedRef(code);
    setBasket([]);
  };

  const quickViewLoc = quickViewProduct ? getLoc(quickViewProduct) : undefined;

  return (
    <section
      id="atelier-boutique"
      className="relative border-b border-brand-roseBeige/60 bg-brand-white py-10 lg:py-12"
    >
      <div className="container-editorial">
        {/* Clean Stacked Header: Title + Basket Pill + Pagination */}
        <Reveal className="flex flex-col justify-between gap-5 border-b border-brand-roseBeige/60 pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl font-medium leading-tight text-brand-black sm:text-4xl lg:text-5xl">
              {t.title}
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-brand-black/80">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-full bg-brand-softPink/75 px-6 py-3 text-sm font-medium text-brand-black shadow-subtle transition-all duration-300 hover:bg-brand-dustyPink"
            >
              <span>{t.basketLabel}</span>
              {totalItems > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-black px-1.5 text-[11px] font-semibold text-brand-white">
                  {totalItems}
                </span>
              )}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>

            <div className="flex items-center gap-3 text-sm font-medium text-brand-dustyPurple">
              <span className="tabular-nums">
                <strong className="text-brand-black">{pad(safePage + 1)}</strong> / {pad(totalPages)}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPageIndex((p) => (p - 1 + totalPages) % totalPages)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-roseBeige text-brand-black transition-colors hover:border-brand-dustyPink hover:bg-brand-roseBeige/35"
                  aria-label="Previous creations"
                >
                  <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setPageIndex((p) => (p + 1) % totalPages)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-roseBeige text-brand-black transition-colors hover:border-brand-dustyPink hover:bg-brand-roseBeige/35"
                  aria-label="Next creations"
                >
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Rounded-full Moment Filter Pills */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {BOUTIQUE_TABS.map((tab) => {
            const isSelected = activeMoment === tab.id;
            const label = isAr ? BOUTIQUE_TABS_AR[tab.id] : tab.label;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveMoment(tab.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 sm:text-sm ${isSelected
                  ? 'bg-brand-dustyPurple text-brand-white shadow-subtle'
                  : 'bg-brand-roseBeige/35 text-brand-black/80 hover:bg-brand-roseBeige/65 hover:text-brand-black'
                  }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Full-Width 4-Card Shelf Row */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleShelfProducts.map((product) => {
            const livePrice = getPriceFor(product);
            const isAdded = justAddedId === product.id;
            const loc = getLoc(product);

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-brand-roseBeige/65 bg-brand-roseBeige/20 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-dustyPink hover:shadow-editorial"
              >
                <button
                  type="button"
                  onClick={() => {
                    setQuickViewProduct(product);
                    setQuickViewQty(1);
                  }}
                  className="block w-full overflow-hidden text-start"
                  aria-label={`Inspect ${loc.name}`}
                >
                  <EditorialImage
                    asset={product.image}
                    priority
                    aspectClassName="aspect-[4/3.2]"
                    imgClassName="group-hover:scale-105"
                  />
                </button>

                <div className="flex flex-1 items-end justify-between gap-3 p-4">
                  <button
                    type="button"
                    onClick={() => {
                      setQuickViewProduct(product);
                      setQuickViewQty(1);
                    }}
                    className="min-w-0 text-start"
                  >
                    <h3 className="line-clamp-2 text-base font-medium leading-snug text-brand-black group-hover:text-brand-dustyPurple">
                      {loc.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-brand-dustyPurple">
                      {formatSar(livePrice)}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => addToBasket(product, 1)}
                    aria-label={`Add ${loc.name}`}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full shadow-subtle transition-colors duration-300 ${isAdded
                      ? 'bg-brand-dustyPink text-brand-black'
                      : 'bg-brand-white text-brand-black hover:bg-brand-dustyPurple hover:text-brand-white'
                      }`}
                  >
                    {isAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Row: 3 Wide Horizontal Feature Spotlight Cards framed in Pink-Purple Jewel Strip */}
        <div
          className="mt-8 rounded-3xl p-4 sm:p-5"
          style={{
            background: 'linear-gradient(135deg, #E88FA8 0%, #997895 55%, #8670B0 100%)',
          }}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {spotlightCards.map((product, idx) => {
              const loc = getLoc(product);
              const livePrice = getPriceFor(product);
              const isAdded = justAddedId === product.id;
              const isFirst = idx === 0;
              const fallbackBadge =
                idx === 0
                  ? isAr
                    ? BOUTIQUE_UI_AR.spotlight
                    : 'Counter Spotlight'
                  : idx === 1
                    ? isAr
                      ? 'المفضّل لدينا'
                      : 'House Favorite'
                    : isAr
                      ? 'الأكثر طلباً'
                      : 'Best Seller';

              return (
                <Reveal key={product.id} delay={idx * 70}>
                  <article className="group grid h-full grid-cols-12 items-center gap-3 overflow-hidden rounded-2xl border border-brand-white/40 bg-brand-white p-5 text-brand-black shadow-editorial transition-all duration-300 hover:-translate-y-0.5">
                    {/* Text & Action Side */}
                    <div className="col-span-7 flex h-full flex-col justify-between">
                      <div>
                        <span className="inline-block rounded-full bg-brand-softPink/55 px-3 py-0.5 text-[11px] font-semibold text-brand-black">
                          {loc.badge ?? fallbackBadge}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setQuickViewProduct(product);
                            setQuickViewQty(1);
                          }}
                          className="mt-2.5 block text-start"
                        >
                          <h3 className="font-serif text-xl font-medium leading-snug text-brand-black transition-colors group-hover:text-brand-dustyPurple sm:text-2xl">
                            {loc.name}
                          </h3>
                        </button>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-brand-black/75">
                          {loc.description}
                        </p>
                      </div>

                      <div className="mt-4">
                        <p className="text-sm font-semibold text-brand-black">
                          {formatSar(livePrice)}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            if (isFirst) {
                              setQuickViewProduct(product);
                              setQuickViewQty(1);
                            } else {
                              addToBasket(product, 1);
                            }
                          }}
                          className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-brand-dustyPurple px-4 py-1.5 text-xs font-medium text-brand-white transition-colors duration-300 hover:bg-brand-dustyPink hover:text-brand-black"
                        >
                          {isFirst ? (
                            <>
                              <span>{isAr ? BOUTIQUE_UI_AR.selectFormat : 'Select Format'}</span>
                              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                            </>
                          ) : isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>{isAr ? BOUTIQUE_UI_AR.added : 'Added'}</span>
                            </>
                          ) : (
                            <>
                              <span>{isAr ? BOUTIQUE_UI_AR.add : 'Add'}</span>
                              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Product Photo Side */}
                    <button
                      type="button"
                      onClick={() => {
                        setQuickViewProduct(product);
                        setQuickViewQty(1);
                      }}
                      className="col-span-5 overflow-hidden rounded-xl"
                      aria-label={`Inspect ${loc.name}`}
                    >
                      <EditorialImage
                        asset={product.image}
                        priority
                        aspectClassName="aspect-square"
                        imgClassName="group-hover:scale-105"
                      />
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= QUICK-VIEW TASTING MODAL ================= */}
      {quickViewProduct && quickViewLoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black/75 p-2.5 backdrop-blur-md sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={quickViewLoc.name}
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="grid max-h-[94dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border-2 border-brand-dustyPink bg-brand-white text-brand-black shadow-2xl md:grid-cols-12 md:overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Column */}
            <div className="relative h-52 bg-brand-black sm:h-72 md:col-span-6 md:h-auto md:min-h-[440px]">
              <EditorialImage
                asset={quickViewProduct.image}
                priority
                className="h-full w-full"
              />
              {quickViewLoc.badge && (
                <span className="pointer-events-none absolute start-4 top-4 rounded-full bg-brand-black/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-softPink">
                  {quickViewLoc.badge}
                </span>
              )}
            </div>

            {/* Details Column */}
            <div className="flex flex-col justify-between bg-brand-white p-5 sm:p-7 md:col-span-6 md:max-h-[94dvh] md:overflow-y-auto lg:p-8">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-dustyPink">
                      {quickViewLoc.momentLabel}
                    </p>
                    <h3 className="mt-1.5 font-serif text-3xl font-semibold leading-tight text-brand-black">
                      {quickViewLoc.name}
                    </h3>
                    <p className="mt-0.5 font-serif text-base italic text-brand-dustyPurple">
                      {quickViewProduct.frenchName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    className="shrink-0 rounded-full border border-brand-dustyPurple/30 bg-brand-roseBeige/30 p-2 text-brand-black transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-white"
                    aria-label="Close product details"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Live Price & Batch Info */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-brand-roseBeige/70 py-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl font-semibold text-brand-black">
                      {formatSar(getPriceFor(quickViewProduct))}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-brand-dustyPurple">
                      {isAr ? BOUTIQUE_UI_AR.sampleTag : 'Sample'}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-brand-lavender">
                    {quickViewLoc.batchNote}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-brand-black">
                  {quickViewLoc.description}
                </p>

                <div className="mt-4 border-s-2 border-brand-dustyPink bg-brand-roseBeige/30 p-3.5 text-xs italic leading-relaxed text-brand-black">
                  &ldquo;{quickViewLoc.tastingNote}&rdquo;
                </div>

                {/* Format options */}
                <div className="mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-dustyPurple">
                    {isAr ? BOUTIQUE_UI_AR.selectFormat : 'Select Format'}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {quickViewProduct.options.map((opt, idx) => {
                      const active = (selectedOptionIdx[quickViewProduct.id] ?? 0) === idx;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            setSelectedOptionIdx((prev) => ({
                              ...prev,
                              [quickViewProduct.id]: idx,
                            }))
                          }
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${active
                            ? 'border-brand-dustyPurple bg-brand-dustyPurple text-brand-white'
                            : 'border-brand-roseBeige bg-brand-roseBeige/25 text-brand-black hover:border-brand-dustyPink'
                            }`}
                        >
                          {quickViewLoc.optionLabel(idx)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Ingredients & Allergens */}
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-brand-roseBeige/70 pt-4 text-xs sm:grid-cols-2">
                  <div>
                    <p className="font-semibold uppercase tracking-[0.16em] text-brand-dustyPurple">
                      {isAr ? BOUTIQUE_UI_AR.ingredients : 'Ingredients'}
                    </p>
                    <ul className="mt-1.5 space-y-1 text-brand-black">
                      {quickViewLoc.ingredients.map((ing) => (
                        <li key={ing}>· {ing}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold uppercase tracking-[0.16em] text-brand-dustyPurple">
                      {isAr ? BOUTIQUE_UI_AR.allergens : 'Allergens'}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {quickViewLoc.allergens.map((al) => (
                        <span
                          key={al}
                          className="rounded-full border border-brand-roseBeige bg-brand-roseBeige/30 px-2.5 py-1 text-[11px] font-medium text-brand-black"
                        >
                          {al}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-brand-roseBeige/70 pt-5">
                <div className="inline-flex items-center rounded-full border border-brand-dustyPurple/35 bg-brand-roseBeige/25">
                  <button
                    type="button"
                    onClick={() => setQuickViewQty((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2 text-brand-black hover:text-brand-dustyPink"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[2.25rem] text-center text-sm font-semibold text-brand-black">
                    {quickViewQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuickViewQty((q) => q + 1)}
                    className="px-3.5 py-2 text-brand-black hover:text-brand-dustyPink"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToBasket(quickViewProduct, quickViewQty);
                    setQuickViewProduct(null);
                    setDrawerOpen(true);
                  }}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-brand-dustyPurple px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-white transition-colors hover:bg-brand-dustyPink hover:text-brand-black"
                >
                  {isAr ? BOUTIQUE_UI_AR.addToBasket : 'Add to Basket'} ·{' '}
                  {formatSar(getPriceFor(quickViewProduct) * quickViewQty)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= SLIDE-OVER ATELIER BASKET DRAWER ================= */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-brand-black/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={t.basketLabel}
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="flex h-[100dvh] w-full max-w-full flex-col bg-brand-white shadow-editorial sm:max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-brand-roseBeige/70 bg-brand-roseBeige/30 px-6 py-5">
              <div>
                <p className="eyebrow">{t.basketLabel}</p>
                <h3 className="mt-1 font-serif text-2xl font-medium text-brand-black">
                  {isAr ? BOUTIQUE_UI_AR.yourSelection : 'Your Selection'} ({totalItems})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 text-brand-dustyPurple hover:text-brand-black"
                aria-label="Close basket"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {basket.length > 0 && (
              <div className="border-b border-brand-roseBeige/60 bg-brand-white px-6 py-3.5">
                <p className="text-xs text-brand-black">
                  {freeRemaining > 0 ? (
                    isAr ? (
                      <>
                        {BOUTIQUE_UI_AR.addMorePrefix}{' '}
                        <strong className="text-brand-dustyPurple">{formatSar(freeRemaining)}</strong>{' '}
                        {BOUTIQUE_UI_AR.addMoreSuffix}
                      </>
                    ) : (
                      <>
                        Add <strong className="text-brand-dustyPurple">{formatSar(freeRemaining)}</strong> more for complimentary courier presentation.
                      </>
                    )
                  ) : (
                    <span className="font-medium text-brand-lavender">
                      {isAr ? BOUTIQUE_UI_AR.freeUnlocked : 'Complimentary courier presentation unlocked.'}
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-brand-roseBeige/50">
                  <div
                    className="h-full bg-gradient-brand-primary transition-all duration-500"
                    style={{ width: `${freeProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {simulatedRef ? (
                <div className="rounded-2xl border border-brand-mauve bg-brand-roseBeige/25 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-lavender" />
                    <div>
                      <p className="eyebrow">
                        {isAr ? BOUTIQUE_UI_AR.simulatedTitle : 'Simulated Order Preview'}
                      </p>
                      <h4 className="mt-1 font-serif text-2xl text-brand-black">
                        {isAr ? BOUTIQUE_UI_AR.simulatedTitle : 'Selection Recorded'}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-brand-black/80">
                        {isAr ? BOUTIQUE_UI_AR.simulatedPrefix : 'Preview reference'}{' '}
                        <span className="font-mono font-semibold text-brand-black">{simulatedRef}</span>{' '}
                        {isAr
                          ? BOUTIQUE_UI_AR.simulatedSuffix
                          : 'prepared locally in your browser. No real payment or bakery transmission occurred.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSimulatedRef(null)}
                        className="mt-5 inline-flex items-center rounded-full border border-brand-dustyPurple px-5 py-2 text-xs font-semibold text-brand-dustyPurple transition-colors hover:bg-brand-dustyPurple hover:text-brand-white"
                      >
                        {isAr ? BOUTIQUE_UI_AR.continueBrowsing : 'Continue Browsing'}
                      </button>
                    </div>
                  </div>
                </div>
              ) : basket.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag className="h-10 w-10 text-brand-dustyPink" strokeWidth={1.3} />
                  <h4 className="mt-4 font-serif text-2xl text-brand-black">
                    {isAr ? BOUTIQUE_UI_AR.emptyBasketTitle : 'Your basket is empty'}
                  </h4>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-brand-dustyPurple">
                    {isAr
                      ? BOUTIQUE_UI_AR.emptyBasketDesc
                      : 'Select any pastry, sourdough loaf, brunch plate, or gift box from the counter to begin.'}
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-brand-roseBeige/60">
                  {basket.map((item) => {
                    const baseProd = BOUTIQUE_PRODUCTS.find((p) => p.id === item.productId);
                    const displayName =
                      isAr && baseProd ? getLoc(baseProd).name : item.name;
                    return (
                      <li key={item.key} className="flex gap-4 py-4">
                        <EditorialImage
                          asset={item.image}
                          priority
                          className="h-20 w-20 shrink-0 rounded-xl"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-serif text-lg leading-snug text-brand-black">
                                {displayName}
                              </p>
                              <p className="text-[11px] text-brand-dustyPurple">
                                {item.optionLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, 0)}
                              className="p-1 text-brand-dustyPurple hover:text-brand-black"
                              aria-label={`Remove ${displayName}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-brand-roseBeige bg-brand-roseBeige/25">
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, item.quantity - 1)}
                                className="px-2.5 py-1 text-brand-black hover:text-brand-dustyPink"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[1.75rem] text-center text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, item.quantity + 1)}
                                className="px-2.5 py-1 text-brand-black hover:text-brand-dustyPink"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <p className="text-sm font-medium text-brand-black">
                              {formatSar(item.unitPrice * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {basket.length > 0 && (
              <div className="border-t border-brand-roseBeige/70 bg-brand-roseBeige/25 px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-brand-dustyPurple">
                    {isAr ? BOUTIQUE_UI_AR.subtotalSample : 'Subtotal (Sample)'}
                  </span>
                  <span className="font-serif text-2xl font-medium text-brand-black">
                    {formatSar(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-brand-dustyPurple">
                  {t.demoNote}
                </p>
                <button
                  type="button"
                  onClick={handleSimulateReserve}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-dustyPurple px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-brand-white transition-colors hover:bg-brand-dustyPink hover:text-brand-black"
                >
                  {t.confirmOrder}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </section>
  );
};

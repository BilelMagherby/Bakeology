import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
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

  const spotlightProduct =
    activeMoment === 'all' ? filteredProducts[0] : undefined;
  const gridProducts =
    activeMoment === 'all' ? filteredProducts.slice(1) : filteredProducts;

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

  const spotlightLoc = spotlightProduct ? getLoc(spotlightProduct) : undefined;
  const quickViewLoc = quickViewProduct ? getLoc(quickViewProduct) : undefined;

  return (
    <section
      id="atelier-boutique"
      className="relative border-b border-caramel/15 bg-ivory-warm py-10 lg:py-14"
    >
      <div className="container-editorial">
        {/* Top Editorial Header + Live Basket Trigger */}
        <Reveal className="flex flex-col justify-between gap-6 border-b border-caramel/20 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-3.5 w-3.5 text-caramel-gold" />
              <p className="eyebrow">{t.eyebrow}</p>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-medium text-caramel sm:text-4xl lg:text-5xl">
              {t.title}
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-espresso-muted sm:mt-3 sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="group inline-flex w-full items-center gap-3.5 self-start border border-caramel/30 bg-ivory px-4 py-3 text-start transition-all duration-300 hover:border-caramel-gold hover:bg-espresso hover:text-ivory sm:w-auto sm:gap-4 sm:px-5 sm:py-3.5 lg:self-auto"
          >
            <div className="relative flex h-10 w-10 items-center justify-center bg-caramel-gold text-espresso-deep">
              <ShoppingBag className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-espresso px-1 text-[10px] font-semibold text-ivory">
                  {totalItems}
                </span>
              )}
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-caramel group-hover:text-caramel-gold">
                {t.basketLabel}
              </p>
              <p className="font-serif text-xl font-medium">
                {totalItems === 0 ? t.emptyBasket : `${totalItems} ${t.itemsLabel} · ${formatSar(subtotal)}`}
              </p>
            </div>
          </button>
        </Reveal>

        {/* Moment Filter Pills */}
        <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {BOUTIQUE_TABS.map((tab) => {
            const isSelected = activeMoment === tab.id;
            const label = isAr ? BOUTIQUE_TABS_AR[tab.id] : tab.label;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveMoment(tab.id)}
                className={`shrink-0 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                  isSelected
                    ? 'bg-espresso text-ivory shadow-subtle'
                    : 'border border-caramel/20 bg-ivory text-espresso/80 hover:border-caramel-gold hover:text-espresso'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Signature Spotlight (All Creations view) */}
        {spotlightProduct && spotlightLoc && (
          <Reveal delay={80} className="mt-10">
            <article className="grid grid-cols-1 overflow-hidden border border-caramel/20 bg-ivory lg:grid-cols-12">
              {/* Spotlight Image */}
              <div className="group relative lg:col-span-7">
                <button
                  type="button"
                  onClick={() => {
                    setQuickViewProduct(spotlightProduct);
                    setQuickViewQty(1);
                  }}
                  className="block h-full w-full text-start"
                  aria-label={`Inspect ${spotlightLoc.name}`}
                >
                  <EditorialImage
                    asset={spotlightProduct.image}
                    priority
                    aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px] xl:min-h-[480px]"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </button>
                <div className="pointer-events-none absolute start-4 top-4 flex items-center gap-2 bg-espresso/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-caramel-gold backdrop-blur-sm sm:start-5 sm:top-5 sm:px-3.5">
                  <Sparkles className="h-3 w-3" />
                  {isAr ? BOUTIQUE_UI_AR.spotlight : 'Counter Spotlight'}
                </div>
              </div>

              {/* Spotlight Details & Live Order Controls */}
              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-5 lg:p-10 xl:p-12">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow">{spotlightLoc.momentLabel}</span>
                    <span className="text-[11px] text-espresso-muted">
                      {spotlightLoc.batchNote}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-3xl font-medium leading-[1.1] text-caramel sm:text-4xl">
                    {spotlightLoc.name}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-olive-deep">
                    {spotlightProduct.frenchName}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-espresso-soft sm:text-base">
                    {spotlightLoc.description}
                  </p>

                  <div className="mt-5 border-s-2 border-caramel-gold ps-4 text-xs italic leading-relaxed text-espresso-muted">
                    &ldquo;{spotlightLoc.tastingNote}&rdquo;
                  </div>

                  {/* Interactive Format Selector */}
                  <div className="mt-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso-muted">
                      {isAr ? BOUTIQUE_UI_AR.selectFormat : 'Select Format'}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {spotlightProduct.options.map((opt, idx) => {
                        const activeOpt = (selectedOptionIdx[spotlightProduct.id] ?? 0) === idx;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              setSelectedOptionIdx((prev) => ({
                                ...prev,
                                [spotlightProduct.id]: idx,
                              }))
                            }
                            className={`border px-3.5 py-2 text-xs font-medium transition-colors ${
                              activeOpt
                                ? 'border-espresso bg-espresso text-ivory'
                                : 'border-caramel/25 bg-ivory-warm/60 text-espresso hover:border-caramel-gold'
                            }`}
                          >
                            {spotlightLoc.optionLabel(idx)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Price & Action Row */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-caramel/20 pt-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-espresso-muted">
                      {isAr ? BOUTIQUE_UI_AR.samplePrice : 'Sample Price'}
                    </p>
                    <p className="font-serif text-3xl font-medium text-espresso">
                      {formatSar(getPriceFor(spotlightProduct))}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setQuickViewProduct(spotlightProduct);
                        setQuickViewQty(1);
                      }}
                      className="border border-caramel/30 bg-ivory p-3.5 text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
                      aria-label={`Quick view ${spotlightLoc.name}`}
                      title={isAr ? BOUTIQUE_UI_AR.ingredients : 'Tasting Notes & Ingredients'}
                    >
                      <Eye className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        addToBasket(spotlightProduct, 1);
                        setDrawerOpen(true);
                      }}
                      className="btn-primary"
                    >
                      {justAddedId === spotlightProduct.id ? (
                        <>
                          <Check className="h-4 w-4" />{' '}
                          {isAr ? BOUTIQUE_UI_AR.addedToBasket : 'Added to Basket'}
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />{' '}
                          {isAr ? BOUTIQUE_UI_AR.addToBasket : 'Add to Basket'}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Curated Boutique Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:gap-7">
          {gridProducts.map((product, idx) => {
            const activeOptIdx = selectedOptionIdx[product.id] ?? 0;
            const livePrice = getPriceFor(product);
            const isAdded = justAddedId === product.id;
            const loc = getLoc(product);

            return (
              <Reveal key={product.id} delay={idx * 70} className="h-full">
                <article className="group flex h-full flex-col border border-caramel/18 bg-ivory transition-all duration-300 hover:border-caramel-gold hover:shadow-editorial">
                  {/* Product Visual */}
                  <div className="relative overflow-hidden">
                    <button
                      type="button"
                      onClick={() => {
                        setQuickViewProduct(product);
                        setQuickViewQty(1);
                      }}
                      className="block w-full text-start"
                      aria-label={`Inspect ${loc.name}`}
                    >
                      <EditorialImage
                        asset={product.image}
                        priority
                        aspectClassName="aspect-[4/3.3]"
                        imgClassName="group-hover:scale-105"
                      />
                    </button>

                    {loc.badge && (
                      <span className="pointer-events-none absolute start-3.5 top-3.5 bg-espresso/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-caramel-gold backdrop-blur-sm">
                        {loc.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setQuickViewProduct(product);
                        setQuickViewQty(1);
                      }}
                      className="absolute end-3.5 top-3.5 flex h-9 w-9 items-center justify-center bg-ivory/92 text-espresso opacity-90 backdrop-blur-sm transition-all duration-300 hover:bg-espresso hover:text-ivory lg:opacity-0 lg:group-hover:opacity-100"
                      aria-label={`Quick view ${loc.name}`}
                      title={isAr ? BOUTIQUE_UI_AR.ingredients : 'Tasting Notes & Ingredients'}
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Product Content */}
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.14em] text-espresso-muted">
                      <span className="font-semibold text-olive-deep">{loc.momentLabel}</span>
                      <span>{loc.batchNote}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setQuickViewProduct(product);
                        setQuickViewQty(1);
                      }}
                      className="mt-2.5 text-start"
                    >
                      <h3 className="font-serif text-2xl font-medium leading-snug text-caramel transition-colors group-hover:text-espresso">
                        {loc.name}
                      </h3>
                      <p className="mt-0.5 font-serif text-base italic text-espresso-muted">
                        {product.frenchName}
                      </p>
                    </button>

                    <p className="mt-3 flex-1 text-sm leading-relaxed text-espresso-soft">
                      {loc.description}
                    </p>

                    {/* Inline Format Selector */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {product.options.map((opt, optIdx) => {
                        const selected = optIdx === activeOptIdx;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              setSelectedOptionIdx((prev) => ({
                                ...prev,
                                [product.id]: optIdx,
                              }))
                            }
                            className={`border px-3 py-1.5 text-xs transition-colors ${
                              selected
                                ? 'border-espresso bg-espresso text-ivory'
                                : 'border-caramel/25 bg-ivory-warm/60 text-espresso/80 hover:border-caramel-gold'
                            }`}
                          >
                            {loc.optionLabel(optIdx)}
                          </button>
                        );
                      })}
                    </div>

                    {/* Footer Price + Add CTA */}
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-caramel/18 pt-4">
                      <div>
                        <span className="font-serif text-2xl font-medium text-espresso">
                          {formatSar(livePrice)}
                        </span>
                        <span className="ms-1.5 text-xs uppercase tracking-[0.12em] text-espresso-muted">
                          {isAr ? BOUTIQUE_UI_AR.sampleTag : 'Sample'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => addToBasket(product, 1)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                          isAdded
                            ? 'bg-espresso text-caramel-gold'
                            : 'bg-caramel-gold text-espresso-deep hover:bg-caramel hover:text-ivory'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />{' '}
                            {isAr ? BOUTIQUE_UI_AR.added : 'Added'}
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />{' '}
                            {isAr ? BOUTIQUE_UI_AR.add : 'Add'}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* ================= QUICK-VIEW TASTING MODAL ================= */}
      {quickViewProduct && quickViewLoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-deep/80 p-2.5 backdrop-blur-md sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={quickViewLoc.name}
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="grid max-h-[94dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto border-2 border-caramel-gold bg-ivory text-espresso shadow-2xl md:grid-cols-12 md:overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Column — fixed clean aspect & min-height */}
            <div className="relative h-52 bg-espresso-deep sm:h-72 md:col-span-6 md:h-auto md:min-h-[440px]">
              <EditorialImage
                asset={quickViewProduct.image}
                priority
                className="h-full w-full"
              />
              {quickViewLoc.badge && (
                <span className="pointer-events-none absolute start-4 top-4 bg-espresso/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-caramel-gold">
                  {quickViewLoc.badge}
                </span>
              )}
            </div>

            {/* Details Column — high-contrast typography */}
            <div className="flex flex-col justify-between bg-ivory p-5 sm:p-7 md:col-span-6 md:max-h-[94dvh] md:overflow-y-auto lg:p-8">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-caramel">
                      {quickViewLoc.momentLabel}
                    </p>
                    <h3 className="mt-1.5 font-serif text-3xl font-semibold leading-tight text-espresso-deep">
                      {quickViewLoc.name}
                    </h3>
                    <p className="mt-0.5 font-serif text-base italic text-caramel">
                      {quickViewProduct.frenchName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    className="shrink-0 border border-caramel/30 bg-ivory-warm p-2 text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
                    aria-label="Close product details"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Live Price & Batch Info */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-caramel/20 py-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl font-semibold text-espresso-deep">
                      {formatSar(getPriceFor(quickViewProduct))}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-caramel">
                      {isAr ? BOUTIQUE_UI_AR.sampleTag : 'Sample'}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-olive-deep">
                    {quickViewLoc.batchNote}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-espresso">
                  {quickViewLoc.description}
                </p>

                <div className="mt-4 border-s-2 border-caramel-gold bg-ivory-warm p-3.5 text-xs italic leading-relaxed text-espresso-deep">
                  &ldquo;{quickViewLoc.tastingNote}&rdquo;
                </div>

                {/* Format options */}
                <div className="mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-caramel">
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
                          className={`border px-3.5 py-2 text-xs font-medium transition-colors ${
                            active
                              ? 'border-espresso bg-espresso text-ivory'
                              : 'border-caramel/30 bg-ivory-warm text-espresso hover:border-caramel-gold'
                          }`}
                        >
                          {quickViewLoc.optionLabel(idx)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Ingredients & Allergens */}
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-caramel/20 pt-4 text-xs sm:grid-cols-2">
                  <div>
                    <p className="font-semibold uppercase tracking-[0.16em] text-caramel">
                      {isAr ? BOUTIQUE_UI_AR.ingredients : 'Ingredients'}
                    </p>
                    <ul className="mt-1.5 space-y-1 text-espresso">
                      {quickViewLoc.ingredients.map((ing) => (
                        <li key={ing}>· {ing}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold uppercase tracking-[0.16em] text-caramel">
                      {isAr ? BOUTIQUE_UI_AR.allergens : 'Allergens'}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {quickViewLoc.allergens.map((al) => (
                        <span
                          key={al}
                          className="border border-caramel/25 bg-ivory-warm px-2.5 py-1 text-[11px] font-medium text-espresso"
                        >
                          {al}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-caramel/20 pt-5">
                <div className="inline-flex items-center border border-caramel/35 bg-ivory-warm">
                  <button
                    type="button"
                    onClick={() => setQuickViewQty((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2.5 text-espresso hover:bg-ivory"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[2.25rem] text-center text-sm font-semibold text-espresso-deep">
                    {quickViewQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuickViewQty((q) => q + 1)}
                    className="px-3.5 py-2.5 text-espresso hover:bg-ivory"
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
                  className="btn-primary flex-1"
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
          className="fixed inset-0 z-50 flex justify-end bg-espresso-deep/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={t.basketLabel}
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="flex h-[100dvh] w-full max-w-full flex-col bg-ivory shadow-editorial sm:max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-caramel/20 bg-ivory-warm px-6 py-5">
              <div>
                <p className="eyebrow">{t.basketLabel}</p>
                <h3 className="mt-1 font-serif text-2xl font-medium text-caramel">
                  {isAr ? BOUTIQUE_UI_AR.yourSelection : 'Your Selection'} ({totalItems})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 text-espresso-muted hover:text-espresso"
                aria-label="Close basket"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {basket.length > 0 && (
              <div className="border-b border-caramel/15 bg-ivory px-6 py-3.5">
                <p className="text-xs text-espresso-soft">
                  {freeRemaining > 0 ? (
                    isAr ? (
                      <>
                        {BOUTIQUE_UI_AR.addMorePrefix}{' '}
                        <strong className="text-caramel">{formatSar(freeRemaining)}</strong>{' '}
                        {BOUTIQUE_UI_AR.addMoreSuffix}
                      </>
                    ) : (
                      <>
                        Add <strong className="text-caramel">{formatSar(freeRemaining)}</strong> more for complimentary courier presentation.
                      </>
                    )
                  ) : (
                    <span className="font-medium text-olive-deep">
                      {isAr ? BOUTIQUE_UI_AR.freeUnlocked : 'Complimentary courier presentation unlocked.'}
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1 w-full bg-ivory-warm">
                  <div
                    className="h-full bg-caramel-gold transition-all duration-500"
                    style={{ width: `${freeProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {simulatedRef ? (
                <div className="border border-olive bg-ivory-warm p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-olive-deep" />
                    <div>
                      <p className="eyebrow">
                        {isAr ? BOUTIQUE_UI_AR.simulatedTitle : 'Simulated Order Preview'}
                      </p>
                      <h4 className="mt-1 font-serif text-2xl text-caramel">
                        {isAr ? BOUTIQUE_UI_AR.simulatedTitle : 'Selection Recorded'}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-espresso-soft">
                        {isAr ? BOUTIQUE_UI_AR.simulatedPrefix : 'Preview reference'}{' '}
                        <span className="font-mono font-semibold text-espresso">{simulatedRef}</span>{' '}
                        {isAr
                          ? BOUTIQUE_UI_AR.simulatedSuffix
                          : 'prepared locally in your browser. No real payment or bakery transmission occurred.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSimulatedRef(null)}
                        className="btn-secondary mt-5"
                      >
                        {isAr ? BOUTIQUE_UI_AR.continueBrowsing : 'Continue Browsing'}
                      </button>
                    </div>
                  </div>
                </div>
              ) : basket.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag className="h-10 w-10 text-caramel-gold/70" strokeWidth={1.3} />
                  <h4 className="mt-4 font-serif text-2xl text-caramel">
                    {isAr ? BOUTIQUE_UI_AR.emptyBasketTitle : 'Your basket is empty'}
                  </h4>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-espresso-muted">
                    {isAr
                      ? BOUTIQUE_UI_AR.emptyBasketDesc
                      : 'Select any pastry, sourdough loaf, brunch plate, or gift box from the counter to begin.'}
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-caramel/15">
                  {basket.map((item) => {
                    const baseProd = BOUTIQUE_PRODUCTS.find((p) => p.id === item.productId);
                    const displayName =
                      isAr && baseProd ? getLoc(baseProd).name : item.name;
                    return (
                      <li key={item.key} className="flex gap-4 py-4">
                        <EditorialImage
                          asset={item.image}
                          priority
                          className="h-20 w-20 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-serif text-lg leading-snug text-caramel">
                                {displayName}
                              </p>
                              <p className="text-[11px] text-espresso-muted">
                                {item.optionLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, 0)}
                              className="p-1 text-espresso-muted hover:text-espresso"
                              aria-label={`Remove ${displayName}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-caramel/25 bg-ivory-warm">
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, item.quantity - 1)}
                                className="px-2.5 py-1 text-espresso hover:bg-ivory"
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
                                className="px-2.5 py-1 text-espresso hover:bg-ivory"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <p className="text-sm font-medium text-espresso">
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
              <div className="border-t border-caramel/20 bg-ivory-warm px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-espresso-muted">
                    {isAr ? BOUTIQUE_UI_AR.subtotalSample : 'Subtotal (Sample)'}
                  </span>
                  <span className="font-serif text-2xl font-medium text-espresso">
                    {formatSar(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-espresso-muted">
                  {t.demoNote}
                </p>
                <button
                  type="button"
                  onClick={handleSimulateReserve}
                  className="btn-primary mt-5 w-full"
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

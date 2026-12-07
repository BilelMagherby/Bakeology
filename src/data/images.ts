import { ImageAsset } from '../types';

/**
 * CENTRALIZED BAKEOLOGY IMAGE MAPPING
 * -----------------------------------------------------------------------------
 * All 15 photographs live under `/public/images/...` and are mapped directly
 * to their matching editorial, collection, and product contexts.
 */

export const SUPPLIED_IMAGES = {
  // Six Collection Photographs (cleanly cropped)
  morningBake: '/images/viennoiserie/the-morning-bake.jpg',
  viennoiserieCounter: '/images/viennoiserie/the-viennoiserie-counter.jpg',
  brunchTable: '/images/brunch/the-brunch-table.jpg',
  savoryOven: '/images/bakery/the-savory-oven.jpg',
  sweetFinish: '/images/pastries/the-sweet-finish.jpg',
  seasonalSpecials: '/images/gifting/seasonal-celebration-specials.jpg',

  // Nine High-Resolution Studio Photographs
  ourStoryMorningTable: '/images/brand/our-story-hero.jpg',
  artisanButterCraft: '/images/brand/artisan-butter-craft.jpg',
  chocolateEntremet: '/images/pastries/chocolate-berry-entremet.jpg',
  briocheEggsBenedict: '/images/brunch/brioche-eggs-benedict.jpg',
  blueberryLavenderCroissant: '/images/croissants/blueberry-lavender-croissant.jpg',
  painSuisse: '/images/viennoiserie/pain-suisse.jpg',
  flutedBrioche: '/images/pastries/fluted-brioche-cruffin.jpg',
  almondCroissant: '/images/croissants/twice-baked-almond-croissant.jpg',
  classicButterCroissant: '/images/croissants/classic-butter-croissant.jpg',
  painAuChocolat: '/images/viennoiserie/pain-au-chocolat.jpg',
} as const;

export const HOME_HERO_SLIDES: ImageAsset[] = [
  {
    src: '/images/hero/hero-butter-croissant.jpg',
    alt: 'Steaming flaky cultured butter croissant with open honeycomb layers beside specialty latte',
    objectPosition: 'center center',
  },
  {
    src: '/images/hero/hero-pain-au-chocolat.jpg',
    alt: 'Golden laminated pain au chocolat with dark couverture chocolate batons on marble',
    objectPosition: 'center center',
  },
  {
    src: '/images/hero/hero-strawberry-shortcake.jpg',
    alt: 'Freshly layered strawberry cream sponge cake slice topped with ripe berries and Chantilly cream',
    objectPosition: 'center center',
  },
];

export const SITE_IMAGES: Record<string, ImageAsset> = {
  // Hero & Page Banners (using full-resolution 1024px studio photography)
  homeHero: {
    src: SUPPLIED_IMAGES.classicButterCroissant,
    alt: 'Freshly baked golden cultured butter croissant with crisp flaky layers on artisan linen',
    objectPosition: 'center center',
  },
  ourStoryHero: {
    src: SUPPLIED_IMAGES.ourStoryMorningTable,
    alt: 'A sunlit Parisian morning table centered on a steaming baker tray of golden croissants and pain au chocolat with cultured butter, café au lait, and friends gathered around',
    objectPosition: 'center 42%',
  },
  bakeryHero: {
    src: SUPPLIED_IMAGES.painSuisse,
    alt: 'Crisp laminated pain suisse halved to reveal warm vanilla custard and dark chocolate drops',
    objectPosition: 'center center',
  },
  occasionsHero: {
    src: SUPPLIED_IMAGES.briocheEggsBenedict,
    alt: 'Toasted house brioche Eggs Benedict with golden poached eggs and velvety hollandaise',
    objectPosition: 'center center',
  },
  standardHero: {
    src: SUPPLIED_IMAGES.artisanButterCraft,
    alt: 'Honest French baking ingredients: cultured butter, stone-milled flour, eggs, and proofed dough',
    objectPosition: 'center 40%',
  },

  // Brand & Editorial Feature Sections
  brandIntro: {
    src: SUPPLIED_IMAGES.blueberryLavenderCroissant,
    alt: 'Signature BAKEOLOGY croissant filled with wild blueberry lavender cream and fresh berries',
    objectPosition: 'center center',
  },
  bakingPromise: {
    src: SUPPLIED_IMAGES.painAuChocolat,
    alt: 'Golden laminated pains au chocolat with warm dark couverture chocolate',
    objectPosition: 'center center',
  },
  giftingBanner: {
    src: SUPPLIED_IMAGES.seasonalSpecials,
    alt: 'Celebration cake, braided brioche, seasonal fruit tart, and butter cookies for gifting',
    objectPosition: 'center center',
  },
  cateringBanner: {
    src: SUPPLIED_IMAGES.brunchTable,
    alt: 'Marble brunch table with avocado poached-egg sourdough tartine, berry pancakes, yogurt bowl, and fresh juice',
    objectPosition: 'center center',
  },
  nextChapter: {
    src: SUPPLIED_IMAGES.flutedBrioche,
    alt: 'Warm fluted laminated brioche dusted with powdered sugar beside fresh berries',
    objectPosition: 'center center',
  },

  // Six Exact Collections
  collectionMorningBake: {
    src: SUPPLIED_IMAGES.morningBake,
    alt: 'The Morning Bake — Crusty country sourdough, warm artisan rolls, butter dish, and steaming morning coffee',
    objectPosition: 'center center',
  },
  collectionViennoiserie: {
    src: SUPPLIED_IMAGES.viennoiserieCounter,
    alt: 'The Viennoiserie Counter — Brass and glass display of butter croissants, almond croissants, and pain aux raisins',
    objectPosition: 'center center',
  },
  collectionBrunchTable: {
    src: SUPPLIED_IMAGES.brunchTable,
    alt: 'The Brunch Table — Sourdough avocado poached-egg tartine, berry pancakes, fruit yogurt bowl, and fresh orange juice',
    objectPosition: 'center center',
  },
  collectionSavoryOven: {
    src: SUPPLIED_IMAGES.savoryOven,
    alt: 'The Savory Oven — Flaky savory quiches, spinach puff pastry tart, and roasted tomato galette baking in the oven',
    objectPosition: 'center center',
  },
  collectionSweetFinish: {
    src: SUPPLIED_IMAGES.sweetFinish,
    alt: 'The Sweet Finish — Chocolate éclair, raspberry tart, Parisian macarons, and dark chocolate cake slice',
    objectPosition: 'center center',
  },
  collectionSeasonal: {
    src: SUPPLIED_IMAGES.seasonalSpecials,
    alt: 'Seasonal & Celebration Specials — Berry celebration cake, braided brioche, fruit tart, star cookies, and dried citrus',
    objectPosition: 'center center',
  },

  // Context-Matched Product & Discipline Photography
  prodButterCroissant: {
    src: SUPPLIED_IMAGES.classicButterCroissant,
    alt: 'Classic Cultured Butter Croissant',
    objectPosition: 'center center',
  },
  prodPainAuChocolat: {
    src: SUPPLIED_IMAGES.painAuChocolat,
    alt: 'Pain au Chocolat with molten 70% dark French chocolate',
    objectPosition: 'center center',
  },
  prodSignatureLavenderCroissant: {
    src: SUPPLIED_IMAGES.blueberryLavenderCroissant,
    alt: 'Signature Blueberry Lavender Cream Croissant',
    objectPosition: 'center center',
  },
  prodAlmondCroissant: {
    src: SUPPLIED_IMAGES.almondCroissant,
    alt: 'Twice-Baked Almond Frangipane Croissant with toasted sliced almonds',
    objectPosition: 'center center',
  },
  prodPainSuisse: {
    src: SUPPLIED_IMAGES.painSuisse,
    alt: 'Crisp Laminated Pain Suisse with vanilla pastry cream and dark chocolate',
    objectPosition: 'center center',
  },
  prodCountrySourdough: {
    src: SUPPLIED_IMAGES.morningBake,
    alt: 'Slow-Fermented Country Sourdough Boule and artisan morning rolls',
    objectPosition: '35% 55%',
  },
  prodEggsBenedict: {
    src: SUPPLIED_IMAGES.briocheEggsBenedict,
    alt: 'Brioche Eggs Benedict with poached eggs and warm hollandaise',
    objectPosition: 'center center',
  },
  prodCafeAuLait: {
    src: SUPPLIED_IMAGES.morningBake,
    alt: 'Steaming specialty morning coffee beside freshly baked sourdough',
    objectPosition: '82% 48%',
  },
  prodEclairMacaron: {
    src: SUPPLIED_IMAGES.sweetFinish,
    alt: 'Dark chocolate éclair, raspberry tart, and Parisian macarons',
    objectPosition: 'center center',
  },
  prodChocolateEntremet: {
    src: SUPPLIED_IMAGES.chocolateEntremet,
    alt: 'Dark Chocolate Berry Entremet topped with raspberries, blueberries, and blackberries',
    objectPosition: 'center center',
  },
  prodFlutedBrioche: {
    src: SUPPLIED_IMAGES.flutedBrioche,
    alt: 'Fluted Laminated Brioche dusted with snow sugar and served with fresh berries',
    objectPosition: 'center center',
  },
  prodBakeologyBox: {
    src: SUPPLIED_IMAGES.seasonalSpecials,
    alt: 'The Bakeology Signature Box & Celebration Assortment',
    objectPosition: 'center center',
  },
  prodBrunchBoard: {
    src: SUPPLIED_IMAGES.brunchTable,
    alt: 'The Brunch Board — French breakfast plates, sourdough tartines, and fresh fruit',
    objectPosition: 'center center',
  },
  prodCroissantAtelier: {
    src: SUPPLIED_IMAGES.viennoiserieCounter,
    alt: 'The Croissant Atelier — Rotating laminated pastries and seasonal fillings',
    objectPosition: 'center center',
  },
};

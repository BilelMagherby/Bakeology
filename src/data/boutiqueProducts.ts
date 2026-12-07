import { ImageAsset } from '../types';
import { SITE_IMAGES } from './images';

export type BoutiqueMoment =
  | 'all'
  | 'morning'
  | 'viennoiserie'
  | 'brunch'
  | 'savory'
  | 'sweet'
  | 'gifting';

export interface BoutiqueOption {
  label: string;
  priceDelta: number;
}

export interface BoutiqueProduct {
  id: string;
  name: string;
  frenchName: string;
  moment: Exclude<BoutiqueMoment, 'all'>;
  momentLabel: string;
  badge?: string;
  batchNote: string;
  description: string;
  tastingNote: string;
  basePrice: number;
  image: ImageAsset;
  options: BoutiqueOption[];
  ingredients: string[];
  allergens: string[];
  featured?: boolean;
}

export const BOUTIQUE_TABS: { id: BoutiqueMoment; label: string }[] = [
  { id: 'all', label: 'All Creations' },
  { id: 'morning', label: 'The Morning Bake' },
  { id: 'viennoiserie', label: 'Viennoiserie Counter' },
  { id: 'brunch', label: 'The Brunch Table' },
  { id: 'savory', label: 'The Savory Oven' },
  { id: 'sweet', label: 'The Sweet Finish' },
  { id: 'gifting', label: 'Gift Boxes' },
];

export const BOUTIQUE_PRODUCTS: BoutiqueProduct[] = [
  {
    id: 'blueberry-lavender-croissant',
    name: 'Blueberry Lavender Cream Croissant',
    frenchName: 'Croissant Crème Myrtille & Lavande',
    moment: 'viennoiserie',
    momentLabel: 'Viennoiserie Counter',
    badge: 'Signature',
    batchNote: 'Limited Morning Batch · 7:00 AM',
    description:
      'Caramelized 27-layer butter croissant filled with wild blueberry compote, piped lavender mascarpone chantilly, and edible gold leaf.',
    tastingNote: 'Crisp shattering crust meets floral Provence lavender and bright wild berry acidity.',
    basePrice: 34,
    image: SITE_IMAGES.prodSignatureLavenderCroissant,
    options: [
      { label: 'Single Piece', priceDelta: 0 },
      { label: 'Duo Box (2 pcs)', priceDelta: 30 },
      { label: 'Atelier Box (4 pcs)', priceDelta: 94 },
    ],
    ingredients: ['84% cultured butter', 'Stone-milled French flour', 'Wild blueberry compote', 'Lavender mascarpone'],
    allergens: ['Wheat', 'Dairy', 'Eggs'],
    featured: true,
  },
  {
    id: 'classic-butter-croissant',
    name: 'Classic Cultured Butter Croissant',
    frenchName: 'Croissant au Beurre',
    moment: 'morning',
    momentLabel: 'The Morning Bake',
    badge: 'House Favorite',
    batchNote: 'Baked Fresh · 7:00 AM & 10:30 AM',
    description:
      '48-hour slow-fermented dough laminated with cultured French-style butter for an airy honeycomb interior and golden crust.',
    tastingNote: 'Rich toasted-butter aroma, delicate flake, and a tender honeycombed crumb.',
    basePrice: 18,
    image: SITE_IMAGES.prodButterCroissant,
    options: [
      { label: 'Single Piece', priceDelta: 0 },
      { label: 'Box of 4', priceDelta: 48 },
      { label: 'Box of 6', priceDelta: 78 },
    ],
    ingredients: ['French T45 flour', '84% cultured butter', 'Natural levain', 'Sea salt'],
    allergens: ['Wheat', 'Dairy', 'Eggs'],
  },
  {
    id: 'pain-au-chocolat',
    name: 'Pain au Chocolat',
    frenchName: 'Chocolatine 70% Valrhona',
    moment: 'morning',
    momentLabel: 'The Morning Bake',
    badge: 'Best Seller',
    batchNote: 'Baked Fresh · 7:00 AM',
    description:
      'Flaky laminated pastry folded around twin batons of 70% single-origin dark French couverture chocolate.',
    tastingNote: 'Deep roasted cocoa batons balanced by warm cultured butter layers.',
    basePrice: 21,
    image: SITE_IMAGES.prodPainAuChocolat,
    options: [
      { label: 'Single Piece', priceDelta: 0 },
      { label: 'Box of 4', priceDelta: 58 },
    ],
    ingredients: ['Laminated butter dough', '70% dark chocolate batons', 'Fresh whole milk'],
    allergens: ['Wheat', 'Dairy', 'Eggs', 'Soy'],
  },
  {
    id: 'twice-baked-almond',
    name: 'Twice-Baked Almond Croissant',
    frenchName: 'Croissant aux Amandes',
    moment: 'viennoiserie',
    momentLabel: 'Viennoiserie Counter',
    batchNote: 'Fresh Batch · 7:30 AM',
    description:
      'Brushed with light orange-blossom syrup, filled with Valencia almond frangipane, and finished with toasted flaked almonds.',
    tastingNote: 'Caramelized almond crunch outside with warm fragrant frangipane at the center.',
    basePrice: 26,
    image: SITE_IMAGES.prodAlmondCroissant,
    options: [
      { label: 'Single Piece', priceDelta: 0 },
      { label: 'Box of 4', priceDelta: 74 },
    ],
    ingredients: ['Cultured butter croissant', 'Valencia almond cream', 'Orange-blossom syrup', 'Sliced almonds'],
    allergens: ['Wheat', 'Tree Nuts (Almonds)', 'Dairy', 'Eggs'],
  },
  {
    id: 'brioche-eggs-benedict',
    name: 'Brioche Eggs Benedict',
    frenchName: 'Œufs Bénédictine sur Brioche',
    moment: 'brunch',
    momentLabel: 'The Brunch Table',
    badge: 'Brunch Classic',
    batchNote: 'Prepared to Order · 8:30 AM – 3:00 PM',
    description:
      'Two free-range poached eggs over toasted house butter brioche with sautéed baby spinach and brown-butter hollandaise.',
    tastingNote: 'Velvety yolk and nutty beurre noisette hollandaise over crisp toasted brioche.',
    basePrice: 62,
    image: SITE_IMAGES.prodEggsBenedict,
    options: [
      { label: 'Classic Spinach', priceDelta: 0 },
      { label: 'Smoked Salmon', priceDelta: 16 },
      { label: 'Wild Mushrooms', priceDelta: 12 },
    ],
    ingredients: ['House butter brioche', 'Free-range eggs', 'Brown-butter hollandaise', 'Baby spinach'],
    allergens: ['Wheat', 'Eggs', 'Dairy'],
  },
  {
    id: 'country-sourdough-boule',
    name: 'Country Sourdough Boule',
    frenchName: 'Pain de Campagne au Levain',
    moment: 'savory',
    momentLabel: 'The Savory Oven',
    batchNote: 'Stone Hearth · 8:00 AM & 1:00 PM',
    description:
      '36-hour cold-fermented naturally leavened boule with a blistered mahogany crust and open, aromatic crumb.',
    tastingNote: 'Gentle lactic tang, caramelized crust, and a supple crumb built for tartines.',
    basePrice: 36,
    image: SITE_IMAGES.prodCountrySourdough,
    options: [
      { label: 'Whole Loaf (850g)', priceDelta: 0 },
      { label: 'Thick Sliced', priceDelta: 0 },
    ],
    ingredients: ['Organic stone-ground wheat', 'Whole-grain rye', 'Wild levain', 'Sea salt'],
    allergens: ['Wheat', 'Rye'],
  },
  {
    id: 'pain-suisse-croustillant',
    name: 'Crisp Laminated Pain Suisse',
    frenchName: 'Pain Suisse Croustillant',
    moment: 'viennoiserie',
    momentLabel: 'Viennoiserie Counter',
    badge: 'Atelier Craft',
    batchNote: 'Baked Fresh · 8:00 AM',
    description:
      'Caramelized striped laminated pastry filled with Madagascar vanilla custard and dark couverture chocolate drops.',
    tastingNote: 'Glass-crisp laminated ridges giving way to silky warm vanilla pastry cream.',
    basePrice: 27,
    image: SITE_IMAGES.prodPainSuisse,
    options: [
      { label: 'Single Piece', priceDelta: 0 },
      { label: 'Box of 4', priceDelta: 76 },
    ],
    ingredients: ['Striped butter dough', 'Vanilla bean custard', '64% dark chocolate drops'],
    allergens: ['Wheat', 'Dairy', 'Eggs', 'Soy'],
  },
  {
    id: 'chocolate-berry-entremet',
    name: 'Dark Chocolate & Berry Entremet',
    frenchName: 'Entremet Chocolat Noir & Fruits Rouges',
    moment: 'sweet',
    momentLabel: 'The Sweet Finish',
    badge: 'Afternoon Ritual',
    batchNote: 'Crafted Daily · 11:00 AM',
    description:
      'Velvety 70% dark chocolate mousse cake finished with crisp cocoa nibs, fresh raspberries, blueberries, and blackberries.',
    tastingNote: 'Silky single-origin dark chocolate lifted by bright seasonal orchard berries.',
    basePrice: 46,
    image: SITE_IMAGES.prodChocolateEntremet,
    options: [
      { label: 'Individual Entremet', priceDelta: 0 },
      { label: 'Duo Tasting Box', priceDelta: 42 },
    ],
    ingredients: ['70% dark chocolate ganache', 'Cocoa nib crust', 'Fresh raspberries & berries'],
    allergens: ['Wheat', 'Dairy', 'Eggs', 'Soy'],
  },
  {
    id: 'fluted-brioche-feuilletee',
    name: 'Fluted Brioche Feuilletée',
    frenchName: 'Brioche Feuilletée au Sucre Neige',
    moment: 'sweet',
    momentLabel: 'The Sweet Finish',
    batchNote: 'Small Afternoon Batches',
    description:
      'Tall fluted laminated butter brioche baked to a deeply caramelized shell, dusted with snow sugar and paired with fresh berries.',
    tastingNote: 'Caramelized golden edges with feather-light laminated butter ribbons inside.',
    basePrice: 29,
    image: SITE_IMAGES.prodFlutedBrioche,
    options: [
      { label: 'Single Brioche', priceDelta: 0 },
      { label: 'Box of 4', priceDelta: 82 },
    ],
    ingredients: ['Cultured butter', 'Free-range eggs', 'Organic cane sugar', 'French flour'],
    allergens: ['Wheat', 'Dairy', 'Eggs'],
  },
  {
    id: 'the-bakeology-box',
    name: 'The Bakeology Signature Box',
    frenchName: 'Coffret Viennoiserie Maison',
    moment: 'gifting',
    momentLabel: 'Gift Boxes',
    badge: 'Gifting Favorite',
    batchNote: 'Packed Warm to Order',
    description:
      'Our embossed presentation box filled with freshly baked croissants, pain au chocolat, almond croissants, and seasonal danishes.',
    tastingNote: 'Designed for weekend hosts, executive mornings, and thoughtful thank-yous.',
    basePrice: 165,
    image: SITE_IMAGES.prodBakeologyBox,
    options: [
      { label: 'Classic (8 pcs)', priceDelta: 0 },
      { label: 'Grand (12 pcs)', priceDelta: 75 },
      { label: 'Atelier (16 pcs)', priceDelta: 145 },
    ],
    ingredients: ['Assorted laminated butter viennoiserie', 'Seasonal house pastries'],
    allergens: ['Wheat', 'Dairy', 'Eggs', 'Tree Nuts', 'Soy'],
  },
];

import { Collection } from '../types';
import { SITE_IMAGES } from './images';

export const COLLECTIONS: Collection[] = [
  {
    id: 'the-morning-bake',
    title: 'The Morning Bake',
    description:
      'Warm butter croissants, pain au chocolat, and fresh baguettes, ready when the doors open.',
    image: SITE_IMAGES.collectionMorningBake,
  },
  {
    id: 'the-viennoiserie-counter',
    title: 'The Viennoiserie Counter',
    description:
      'Laminated pastries, danishes, and seasonal creations with crisp honeycomb layers and a soft, golden crumb.',
    image: SITE_IMAGES.collectionViennoiserie,
  },
  {
    id: 'the-brunch-table',
    title: 'The Brunch Table',
    description:
      'Artisanal tartines, egg dishes, and brunch plates made for sharing, slow mornings, and long conversations.',
    image: SITE_IMAGES.collectionBrunchTable,
  },
  {
    id: 'the-savory-oven',
    title: 'The Savory Oven',
    description:
      'Savory laminated bakes, filled croissants, quiches, and warm brioche sandwiches, served fresh from the oven.',
    image: SITE_IMAGES.collectionSavoryOven,
  },
  {
    id: 'the-sweet-finish',
    title: 'The Sweet Finish',
    description:
      'Delicate tarts, choux, cakes, and cookies for coffee breaks and sweet endings.',
    image: SITE_IMAGES.collectionSweetFinish,
  },
  {
    id: 'seasonal-celebration-specials',
    title: 'Seasonal & Celebration Specials',
    description:
      'Limited creations for Ramadan, Eid, Saudi National Day, and the seasons throughout the year.',
    image: SITE_IMAGES.collectionSeasonal,
  },
];

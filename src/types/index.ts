export interface ImageAsset {
  src: string;
  alt: string;
  objectPosition?: string;
  futurePath?: string;
}

export type CollectionSlug =
  | 'the-morning-bake'
  | 'the-viennoiserie-counter'
  | 'the-brunch-table'
  | 'the-savory-oven'
  | 'the-sweet-finish'
  | 'seasonal-celebration-specials';

export interface Collection {
  id: CollectionSlug;
  title: string;
  description: string;
  image: ImageAsset;
}

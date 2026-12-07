import React from 'react';

export interface SocialChannel {
  id: string;
  name: string;
  arName: string;
  handle: string;
  href: string;
  icon: React.ReactNode;
}

export const LINKTREE_URL = 'https://linktr.ee/bakeology';

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    arName: 'إنستغرام',
    handle: '@bakeology2027',
    href: 'https://instagram.com/bakeology2027',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    arName: 'تيك توك',
    handle: '@bakeolog_y',
    href: 'https://www.tiktok.com/@bakeolog_y',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
  {
    id: 'x',
    name: 'X',
    arName: 'إكس (X)',
    handle: '@Bakeolog_y',
    href: 'https://x.com/Bakeolog_y',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    name: 'Facebook',
    arName: 'فيسبوك',
    handle: 'Bakeology',
    href: 'https://facebook.com/Bakeology',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.7V21h3.3z" />
      </svg>
    ),
  },
  {
    id: 'threads',
    name: 'Threads',
    arName: 'ثريدز',
    handle: '@bakeology2027',
    href: 'https://threads.net/@bakeology2027',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M16.15 11.17c-.08-.04-.16-.08-.25-.11-.15-2.66-1.6-4.18-4.04-4.2h-.04c-1.46 0-2.67.62-3.42 1.75l1.46 1c.54-.82 1.35-1 1.96-1h.03c.82.01 1.43.24 1.83.7.29.33.48.79.58 1.38-.7-.12-1.46-.16-2.27-.11-2.28.13-3.75 1.46-3.65 3.31.05.94.52 1.75 1.32 2.28.68.45 1.56.67 2.47.62 1.2-.07 2.15-.53 2.8-1.37.5-.64.81-1.46.94-2.5.56.34.98.79 1.21 1.33.39.91.41 2.4-.8 3.61-1.06 1.06-2.34 1.52-4.27 1.54-2.14-.02-3.76-.71-4.81-2.05-.99-1.26-1.5-3.07-1.52-5.38.02-2.31.53-4.12 1.52-5.38 1.05-1.34 2.67-2.03 4.81-2.05 2.16.02 3.81.72 4.9 2.07.53.66.93 1.49 1.19 2.46l1.73-.46c-.32-1.2-.82-2.23-1.51-3.09-1.44-1.78-3.55-2.7-6.29-2.72h-.02c-2.73.02-4.82.94-6.22 2.74-1.24 1.58-1.88 3.77-1.91 6.5v.02c.03 2.73.67 4.92 1.91 6.5 1.4 1.8 3.49 2.72 6.22 2.74h.02c2.41-.02 4.12-.65 5.53-2.06 1.87-1.87 1.81-4.21 1.2-5.64-.43-1-1.25-1.82-2.37-2.33zm-4.08 3.91c-1 .06-2.05-.39-2.1-1.36-.04-.72.51-1.52 2.16-1.61.19-.01.38-.02.56-.02.61 0 1.18.06 1.7.17-.19 2.42-1.33 2.77-2.32 2.82z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    name: 'YouTube',
    arName: 'يوتيوب',
    handle: '@Bakeology2027',
    href: 'https://youtube.com/@Bakeology2027',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.95C18.14 5.58 12 5.58 12 5.58s-6.14 0-7.86.47A2.75 2.75 0 0 0 2.2 8c-.47 1.73-.47 5.33-.47 5.33s0 3.6.47 5.33a2.75 2.75 0 0 0 1.94 1.95c1.72.47 7.86.47 7.86.47s6.14 0 7.86-.47a2.75 2.75 0 0 0 1.94-1.95c.47-1.73.47-5.33.47-5.33s0-3.6-.47-5.33zM9.95 16.56V10.1l5.2 3.23-5.2 3.23z" />
      </svg>
    ),
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    arName: 'سناب شات',
    handle: 'bakeology2027',
    href: 'https://www.snapchat.com/add/bakeology2027',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M12.2 3c-2.9 0-5.1 2-5.1 5.1 0 .9.1 2 .2 2.7-.3.1-.6.1-.9.1-.4 0-.9-.2-1.2-.2-.5 0-.9.3-.9.7 0 .5.6.8 1.2 1 .7.2 1.2.4 1.3.7.1.3-.1.7-.4 1.2-.6 1-1.7 2-3.2 2.3-.3.1-.5.3-.5.6 0 .4.4.7 1.2.8.6.1 1.1.2 1.4.4.2.1.2.4.3.7.1.4.4.6.8.6.4 0 .9-.1 1.6-.1.8 0 1.5.2 2.2.7.7.4 1.4.8 2.4.8s1.7-.4 2.4-.8c.7-.4 1.4-.7 2.2-.7.7 0 1.2.1 1.6.1.4 0 .7-.2.8-.6.1-.3.1-.6.3-.7.3-.2.8-.3 1.4-.4.8-.1 1.2-.4 1.2-.8 0-.3-.2-.5-.5-.6-1.5-.3-2.6-1.3-3.2-2.3-.3-.5-.5-.9-.4-1.2.1-.3.6-.5 1.3-.7.6-.2 1.2-.5 1.2-1 0-.4-.4-.7-.9-.7-.3 0-.8.2-1.2.2-.3 0-.6 0-.9-.1.1-.7.2-1.8.2-2.7 0-3.1-2.2-5.1-5.1-5.1h-.4z" />
      </svg>
    ),
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    arName: 'بنترست',
    handle: '@bakeology2027',
    href: 'https://www.pinterest.com/bakeology2027/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M12.02 2C6.5 2 3 5.7 3 9.74c0 2.02 1.07 4.54 2.78 5.34.26.12.4.07.46-.18.05-.2.28-1.13.38-1.57.03-.14.02-.26-.1-.4-.56-.68-1.01-1.92-1.01-3.09 0-2.99 2.26-5.88 6.1-5.88 3.32 0 5.64 2.26 5.64 5.5 0 3.66-1.85 6.21-4.26 6.21-1.33 0-2.32-1.1-2-2.45.38-1.6 1.12-3.33 1.12-4.49 0-1.03-.55-1.9-1.7-1.9-1.35 0-2.43 1.39-2.43 3.26 0 1.19.4 1.99.4 1.99s-1.35 5.71-1.6 6.76c-.42 1.8.06 4.71.1 4.96.02.15.2.19.29.07.12-.16 1.66-2.45 2.09-4.1.16-.59.8-3.08.8-3.08.42.81 1.66 1.5 2.97 1.5 3.91 0 6.72-3.6 6.72-8.06C19.75 5.32 16.43 2 12.02 2z" />
      </svg>
    ),
  },
];

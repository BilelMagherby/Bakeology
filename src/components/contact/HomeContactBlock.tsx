import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Reveal } from '../common/Reveal';
import { useLanguage } from '../../context/LanguageContext';
import { SOCIAL_CHANNELS } from './socialChannels';

const CONTACT_COPY = {
  en: {
    eyebrow: 'Connect With Us',
    title: 'Contact Us',
    subtitle:
      'Whether you are planning a bespoke catering table, curated corporate gifting, or simply wish to connect with our bakery, reach us anytime through our official channels.',
  },
  ar: {
    eyebrow: 'تواصلوا معنا',
    title: 'تواصل معنا',
    subtitle:
      'سواء كنتم تخططون لمائدة ضيافة خاصة، أو هدايا مؤسسية مختارة، أو ترغبون في التواصل مع مخبزنا، يسعدنا تواصلكم معنا في أي وقت عبر قنواتنا الرسمية.',
  },
};

export const HomeContactBlock: React.FC = () => {
  const { lang } = useLanguage();
  const isAr = lang === 'ar';
  const t = CONTACT_COPY[lang];

  return (
    <section
      id="contact-us"
      className="scroll-mt-24 border-t border-caramel/20 bg-ivory py-12 lg:py-16"
    >
      <div className="container-editorial">
        <Reveal className="border-b border-caramel/20 pb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-caramel-gold" />
              <p className="eyebrow">{t.eyebrow}</p>
            </div>

            <h2 className="mt-3 font-serif text-3xl font-medium text-espresso sm:text-4xl lg:text-5xl">
              {t.title}
            </h2>

            <p className="mt-3 text-base leading-[1.85] text-espresso-soft sm:text-lg">
              {t.subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-8">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4">
            {SOCIAL_CHANNELS.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${isAr ? channel.arName : channel.name} — ${channel.handle}`}
                className="group flex items-center justify-between gap-3 border border-caramel/25 bg-ivory-warm px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-caramel-gold hover:bg-ivory hover:shadow-subtle"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-espresso text-caramel-gold transition-colors duration-300 group-hover:bg-caramel group-hover:text-ivory">
                    {channel.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-espresso group-hover:text-caramel">
                      {isAr ? channel.arName : channel.name}
                    </p>
                    <p className="truncate text-xs text-espresso-muted" dir="ltr">
                      {channel.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-caramel-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

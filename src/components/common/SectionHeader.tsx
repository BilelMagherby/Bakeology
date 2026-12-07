import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}) => {
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-2xl flex-col ${alignClasses} ${className}`}>
      <span className={light ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</span>
      <h2
        className={`mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.85rem] ${
          light ? 'text-ivory' : 'text-caramel'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            light ? 'text-ivory/80' : 'text-espresso-muted'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

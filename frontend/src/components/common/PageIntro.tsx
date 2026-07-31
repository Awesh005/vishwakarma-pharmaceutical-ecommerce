import React from 'react';

export const PageIntro = ({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}) => (
  <section className="section-wrap pt-5 md:pt-8">
    <div className="story-card overflow-hidden p-4 md:p-8">
      <div className="flex flex-col gap-4 md:gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">{eyebrow}</p>
          <h1 className="display-font mt-1 md:mt-2 text-2xl md:text-4xl lg:text-6xl font-bold text-[var(--text)]">{title}</h1>
          <p className="mt-2 md:mt-4 max-w-3xl text-xs md:text-sm leading-6 md:leading-7 text-[var(--text-muted)]">{description}</p>
        </div>
        {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </div>
  </section>
);

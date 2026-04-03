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
  <section className="section-wrap pt-8">
    <div className="story-card overflow-hidden p-6 md:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">{eyebrow}</p>
          <h1 className="display-font mt-2 text-4xl font-bold text-[var(--text)] md:text-6xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--text-muted)] md:text-base">{description}</p>
        </div>
        {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </div>
  </section>
);

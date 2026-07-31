import React from 'react';
import { AdminSidebar } from './AdminSidebar';

export const AdminLayout = ({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="page-shell pb-6">
    <div className="section-wrap grid gap-4 md:gap-6 pt-6 md:pt-8 lg:grid-cols-[280px_minmax(0,1fr)]">
      <AdminSidebar />
      <main className="space-y-4 md:space-y-6">
        <div className="story-card p-5 md:p-8">
          <div className="flex flex-col gap-3 md:gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs md:text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Admin Panel</p>
              <h1 className="display-font mt-1 md:mt-2 text-2xl md:text-4xl lg:text-5xl font-bold text-[var(--text)]">{title}</h1>
              <p className="mt-2 md:mt-3 max-w-3xl text-xs md:text-sm leading-6 md:leading-7 text-[var(--text-muted)]">{description}</p>
            </div>
            {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
          </div>
        </div>
        {children}
      </main>
    </div>
  </div>
);

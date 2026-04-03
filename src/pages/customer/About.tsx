import { Factory, Globe2, HeartHandshake, Leaf } from 'lucide-react';
import { PageIntro } from '../../components/common/PageIntro';

const points = [
  {
    icon: Factory,
    title: 'Manufacturer-led catalogue',
    copy: 'The business covers manufacturing, supply, distribution, import, and export of electro homoeopathic medicines.',
  },
  {
    icon: Leaf,
    title: 'Category breadth',
    copy: 'The range spans spagiric, dilution, compound, patient medicines, special medicines, and tonics.',
  },
  {
    icon: HeartHandshake,
    title: 'Relationship focus',
    copy: 'The goal is long-term trust with doctors, distributors, retailers, and direct customers.',
  },
  {
    icon: Globe2,
    title: 'India-ready fulfillment',
    copy: 'The storefront and admin design now support nationwide enquiries, order tracking, and stock visibility.',
  },
];

export const About = () => (
  <div className="page-shell pb-6">
    <PageIntro
      eyebrow="About Us"
      title="A more credible digital presence for the company."
      description="Vishwakarma Pharmaceutical and Company Pvt. Ltd. is positioned here as a structured manufacturer and supplier rather than a simple placeholder website."
    />

    <section className="section-wrap mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="story-card p-6 md:p-8">
        <h2 className="display-font text-4xl font-bold text-[var(--text)]">Who we are</h2>
        <div className="mt-5 space-y-4 text-sm leading-8 text-[var(--text-muted)] md:text-base">
          <p>
            Vishwakarma Pharmaceutical and Company Pvt. Ltd. operates from Bishrampur, Palamau, Jharkhand and focuses on electro homoeopathic medicine across multiple product families.
          </p>
          <p>
            The redesign strengthens that identity by giving the storefront clearer hierarchy, stronger trust cues, and a usable admin side for day-to-day operations like stock review, prescription approval, and reporting.
          </p>
          <p>
            Instead of isolated pages, the site now behaves more like a compact business system with connected customer and admin workflows.
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {points.map(({ icon: Icon, title, copy }) => (
          <article key={title} className="story-card p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--brand-strong)]">
              <Icon size={20} />
            </div>
            <h3 className="display-font mt-4 text-3xl font-bold text-[var(--text)]">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  </div>
);

import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Beaker, HeartPulse, ShieldPlus, Truck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { categories } from '../../data/mockData';
import { ProductCard } from '../../components/customer/ProductCard';

const trustPoints = [
  { icon: ShieldPlus, label: 'Quality formulations' },
  { icon: Truck, label: 'Reliable delivery support' },
  { icon: HeartPulse, label: 'Patient-first product access' },
];

const highlights = [
  { title: 'Spagiric Range', copy: 'Focused formulations for everyday therapeutic support.' },
  { title: 'Patient Medicines', copy: 'Popular blends and tonics prepared for practical use.' },
  { title: 'Compound Selection', copy: 'Broader catalogue for clinics, resellers, and repeat orders.' },
];

export const Home = () => {
  const { products } = useStore();
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="page-shell pb-6">
      <section className="section-wrap pt-6">
        <div className="hero-grid grain-overlay overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,rgba(255,250,241,0.94)_0%,rgba(244,236,221,0.96)_50%,rgba(214,232,223,0.88)_100%)] px-6 py-8 shadow-[0_28px_80px_rgba(38,58,46,0.12)] md:px-10 md:py-12">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:items-end">
            <div className="fade-up space-y-6">
              <p className="pill w-fit bg-white/70 text-[var(--brand-strong)]">
                <BadgeCheck size={14} />
                Electro Homoeopathic Manufacturer
              </p>
              <div className="space-y-4">
                <h1 className="display-font max-w-4xl text-5xl font-bold leading-[0.95] text-[var(--text)] md:text-7xl">
                  Medicines presented with more trust, warmth, and clarity.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[var(--text-muted)] md:text-lg">
                  Vishwakarma Pharmaceutical and Company Pvt. Ltd. manufactures, supplies, distributes, imports, and exports electro homoeopathic medicine with a broader catalogue for clinics, retailers, and direct customers.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link to="/products" className="button-primary">
                  Browse Products
                  <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="button-secondary">
                  Talk to Us
                </Link>
              </div>

              <div className="grid gap-3 pt-2 sm:grid-cols-3">
                {trustPoints.map(({ icon: Icon, label }) => (
                  <div key={label} className="story-card flex items-center gap-3 p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--brand-strong)]">
                      <Icon size={18} />
                    </div>
                    <p className="text-sm font-semibold text-[var(--text)]">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="fade-up-delay rounded-[32px] bg-[var(--surface-dark)] p-6 text-white shadow-[0_28px_70px_rgba(16,35,28,0.24)]">
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-white/58">Why customers stay</p>
              <div className="mt-6 grid gap-4">
                <div className="metric-card">
                  <p className="text-4xl font-black">46+</p>
                  <p className="mt-2 text-sm text-white/72">Products already showcased in the current storefront.</p>
                </div>
                <div className="metric-card">
                  <p className="text-4xl font-black">6</p>
                  <p className="mt-2 text-sm text-white/72">Product families including spagiric, compound, tonics, and patient medicines.</p>
                </div>
                <div className="metric-card">
                  <p className="text-4xl font-black">India</p>
                  <p className="mt-2 text-sm text-white/72">Delivery-ready presentation for nationwide enquiries and repeat orders.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap mt-12">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="story-card p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--brand-strong)]">
                <Beaker size={20} />
              </div>
              <h2 className="display-font text-3xl font-bold text-[var(--text)]">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap mt-12">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Featured Collection</p>
            <h2 className="display-font mt-2 text-4xl font-bold text-[var(--text)] md:text-5xl">
              A storefront with more presence.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-[var(--text-muted)]">
            The first impression matters. These featured products now sit inside clearer cards with better hierarchy, category cues, and a stronger sense of brand.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <section className="section-wrap mt-12">
        <div className="story-card overflow-hidden p-6 md:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Catalogue Families</p>
              <h2 className="display-font mt-2 text-4xl font-bold text-[var(--text)]">Built around your current medicine categories.</h2>
            </div>
            <Link to="/products" className="button-primary w-fit">
              See full catalogue
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {categories.map((category) => (
              <span key={category} className="pill bg-[var(--bg-soft)] text-[var(--brand-strong)]">
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Beaker, HeartPulse, ShieldPlus, Truck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../../components/customer/ProductCard';

const trustPoints = [
  { icon: ShieldPlus, label: 'Quality formulations' },
  { icon: Truck, label: 'Reliable delivery' },
  { icon: HeartPulse, label: 'Patient-first access' },
];

const highlights = [
  { title: 'Spagiric Range', copy: 'Focused formulations for everyday therapeutic support.' },
  { title: 'Patient Medicines', copy: 'Popular blends and tonics prepared for practical use.' },
  { title: 'Compound Selection', copy: 'Broader catalogue for clinics, resellers, and repeat orders.' },
];

export const Home = () => {
  const { products, categories } = useStore();
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="page-shell pb-6">
      {/* ===== HERO ===== */}
      <section className="section-wrap pt-4 md:pt-6">
        <div className="hero-grid grain-overlay overflow-hidden rounded-[24px] md:rounded-[36px] bg-[linear-gradient(135deg,rgba(255,250,241,0.94)_0%,rgba(244,236,221,0.96)_50%,rgba(214,232,223,0.88)_100%)] px-4 py-6 md:px-10 md:py-12 shadow-[0_28px_80px_rgba(38,58,46,0.12)]">
          <div className="grid gap-6 md:gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:items-end">
            <div className="fade-up space-y-4 md:space-y-6">
              <p className="pill w-fit bg-white/70 text-[var(--brand-strong)] text-[10px] md:text-xs">
                <BadgeCheck size={14} />
                Electro Homoeopathic Manufacturer
              </p>
              <div className="space-y-3 md:space-y-4">
                <h1 className="display-font max-w-4xl text-3xl md:text-5xl lg:text-7xl font-bold leading-[0.95] text-[var(--text)]">
                  Medicines presented with more trust, warmth, and clarity.
                </h1>
                <p className="max-w-2xl text-sm md:text-base lg:text-lg leading-6 md:leading-8 text-[var(--text-muted)]">
                  Vishwakarma Pharmaceutical and Company Pvt. Ltd. manufactures, supplies, distributes, imports, and exports electro homoeopathic medicine.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link to="/products" className="button-primary text-sm md:text-base">
                  Browse Products
                  <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="button-secondary text-sm md:text-base">
                  Talk to Us
                </Link>
              </div>

              <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
                {trustPoints.map(({ icon: Icon, label }) => (
                  <div key={label} className="story-card flex flex-row sm:flex-col lg:flex-row items-center gap-3 sm:gap-2 lg:gap-3 p-3 sm:p-4 text-left sm:text-center lg:text-left">
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-[var(--accent-soft)] text-[var(--brand-strong)] shrink-0">
                      <Icon size={18} />
                    </div>
                    <p className="text-sm font-semibold text-[var(--text)] leading-tight">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="fade-up-delay rounded-[20px] md:rounded-[32px] bg-[var(--surface-dark)] p-5 md:p-6 text-white shadow-[0_28px_70px_rgba(16,35,28,0.24)]">
              <p className="text-xs md:text-sm font-bold uppercase tracking-[0.28em] text-white/58">Why customers stay</p>
              <div className="mt-4 md:mt-6 grid gap-3 md:gap-4">
                <div className="metric-card">
                  <p className="text-2xl md:text-4xl font-black">46+</p>
                  <p className="mt-1 md:mt-2 text-xs md:text-sm text-white/72">Products in current storefront.</p>
                </div>
                <div className="metric-card">
                  <p className="text-2xl md:text-4xl font-black">6</p>
                  <p className="mt-1 md:mt-2 text-xs md:text-sm text-white/72">Product families including spagiric, compound, tonics & patient medicines.</p>
                </div>
                <div className="metric-card">
                  <p className="text-2xl md:text-4xl font-black">India</p>
                  <p className="mt-1 md:mt-2 text-xs md:text-sm text-white/72">Nationwide delivery for enquiries and repeat orders.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HIGHLIGHTS ===== */}
      <section className="section-wrap mt-8 md:mt-12">
        <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="story-card p-5 md:p-6">
              <div className="mb-3 md:mb-4 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-xl md:rounded-2xl bg-[var(--accent-soft)] text-[var(--brand-strong)]">
                <Beaker size={18} />
              </div>
              <h2 className="display-font text-xl md:text-3xl font-bold text-[var(--text)]">{item.title}</h2>
              <p className="mt-2 md:mt-3 text-xs md:text-sm leading-6 md:leading-7 text-[var(--text-muted)]">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="section-wrap mt-8 md:mt-12">
        <div className="mb-4 md:mb-6 flex flex-col gap-3 md:gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Featured Collection</p>
            <h2 className="display-font mt-1 md:mt-2 text-2xl md:text-4xl lg:text-5xl font-bold text-[var(--text)]">
              A storefront with more presence.
            </h2>
          </div>
          <p className="max-w-xl text-xs md:text-sm leading-6 md:leading-7 text-[var(--text-muted)]">
            These featured products sit inside clearer cards with better hierarchy, category cues, and a stronger brand presence.
          </p>
        </div>

        <div className="grid gap-4 md:gap-6 grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {featuredProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="section-wrap mt-8 md:mt-12">
        <div className="story-card overflow-hidden p-5 md:p-8">
          <div className="flex flex-col gap-4 md:gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Catalogue Families</p>
              <h2 className="display-font mt-1 md:mt-2 text-xl md:text-4xl font-bold text-[var(--text)]">Built around your current medicine categories.</h2>
            </div>
            <Link to="/products" className="button-primary w-fit text-sm">
              See full catalogue
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-5 md:mt-8 flex flex-wrap gap-2 md:gap-3">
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

import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../../components/customer/ProductCard';

export const ProductListing = ({ forcedCategory }: { forcedCategory?: string }) => {
  const { products, categories } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>(forcedCategory ?? 'All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedCategory(forcedCategory ?? 'All');
  }, [forcedCategory]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const normalizedQuery = query.trim().toLowerCase();
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.medicineCode.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [products, query, selectedCategory]);

  return (
    <div className="page-shell pb-6">
      <section className="section-wrap pt-5 md:pt-8">
        <div className="story-card overflow-hidden p-4 md:p-8">
          <div className="flex flex-col gap-4 md:gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Product Catalogue</p>
              <h1 className="display-font mt-1 md:mt-2 text-2xl md:text-4xl lg:text-6xl font-bold text-[var(--text)]">
                {forcedCategory ? forcedCategory : 'Find the right medicine faster.'}
              </h1>
              <p className="mt-2 md:mt-4 max-w-2xl text-xs md:text-sm leading-6 md:leading-7 text-[var(--text-muted)]">
                Browse electro homoeopathic medicines across spagiric, dilution, compound, tonic, and patient-focused categories.
              </p>
            </div>

            <div className="glass-panel flex w-full max-w-md items-center gap-3 rounded-full px-4 py-3">
              <Search size={16} className="text-[var(--text-muted)] shrink-0" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search medicine name or code"
                className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-muted)]"
              />
            </div>
          </div>

          {/* Horizontal scrollable on mobile */}
          <div className="mt-4 md:mt-6 flex gap-2 md:gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
            {['All', ...categories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                disabled={Boolean(forcedCategory && category !== forcedCategory && category !== 'All')}
                className={`rounded-full px-3 md:px-4 py-2 text-xs md:text-sm font-semibold transition whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-[var(--surface-dark)] text-white shadow-[0_12px_28px_rgba(22,49,39,0.16)]'
                    : 'border border-[var(--line)] bg-white/72 text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap mt-5 md:mt-8">
        <div className="mb-3 md:mb-5 flex items-center justify-between">
          <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">
            Showing {filteredProducts.length} products
          </p>
        </div>

        <div className="grid gap-3 md:gap-6 grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

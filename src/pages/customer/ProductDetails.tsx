import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, HeartPulse, ShoppingCart, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, addToCart } = useStore();

  const product = getProductById(Number(id));

  if (!product) {
    return (
      <div className="page-shell pb-6">
        <section className="section-wrap pt-8">
          <div className="story-card p-8">
            <h1 className="display-font text-4xl font-bold text-[var(--text)]">Product not found</h1>
            <Link to="/products" className="button-primary mt-6 w-fit">
              Back to Products
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product.id, 1);
    navigate('/cart');
  };

  return (
    <div className="page-shell pb-6">
      <section className="section-wrap pt-8">
        <div className="mb-4">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)]">
            <ArrowLeft size={16} />
            Back to catalogue
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="product-card p-5 md:p-6">
            <div className="overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,rgba(211,162,79,0.18),rgba(31,107,82,0.08))] p-4">
              <img src={product.image} alt={product.name} className="h-[420px] w-full rounded-[24px] object-cover" />
            </div>
          </div>

          <div className="story-card p-6 md:p-8">
            <div className="flex flex-wrap gap-3">
              <span className="pill">{product.category}</span>
              <span className="pill">{product.bottleSize}</span>
              <span className="pill">{product.medicineCode}</span>
            </div>

            <h1 className="display-font mt-5 text-4xl font-bold text-[var(--text)] md:text-5xl">{product.name}</h1>
            <p className="mt-4 text-sm leading-7 text-[var(--text-muted)] md:text-base">{product.description}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[24px] bg-[var(--bg-soft)] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Price</p>
                <p className="mt-2 text-3xl font-black text-[var(--brand-strong)]">₹{product.price}</p>
              </div>
              <div className="rounded-[24px] bg-[var(--bg-soft)] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Available</p>
                <p className="mt-2 text-3xl font-black text-[var(--brand-strong)]">{product.stock}</p>
              </div>
              <div className="rounded-[24px] bg-[var(--bg-soft)] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Prescription</p>
                <p className="mt-2 text-lg font-black text-[var(--brand-strong)]">
                  {product.prescriptionRequired ? 'Required' : 'Not Required'}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              <div className="flex items-center gap-3 rounded-[20px] border border-[var(--line)] bg-white/70 p-4">
                <ShieldCheck size={18} className="text-[var(--brand-strong)]" />
                <p className="text-sm text-[var(--text)]">Prepared for a cleaner and more trustworthy product presentation.</p>
              </div>
              <div className="flex items-center gap-3 rounded-[20px] border border-[var(--line)] bg-white/70 p-4">
                <BadgeCheck size={18} className="text-[var(--brand-strong)]" />
                <p className="text-sm text-[var(--text)]">Suitable for catalogue browsing, repeat ordering, and admin stock tracking.</p>
              </div>
              <div className="flex items-center gap-3 rounded-[20px] border border-[var(--line)] bg-white/70 p-4">
                <HeartPulse size={18} className="text-[var(--brand-strong)]" />
                <p className="text-sm text-[var(--text)]">Prescription-restricted items automatically move into admin approval workflow.</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={handleAddToCart} className="button-primary">
                <ShoppingCart size={16} />
                Add to Cart
              </button>
              <Link to="/products" className="button-secondary">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

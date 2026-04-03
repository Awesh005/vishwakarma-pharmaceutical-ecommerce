import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';

export const Checkout = () => {
  const navigate = useNavigate();
  const { cartItemsDetailed, cartTotal, discount } = useStore();

  const requiresPrescription = cartItemsDetailed.some((item) => item.product.prescriptionRequired);

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="Checkout"
        title="Move from cart to confirmed order."
        description="This flow now uses the live cart, customer, prescription, payment, and admin states instead of static placeholder buttons."
      />

      <section className="section-wrap mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="story-card p-6">
          <h2 className="display-font text-3xl font-bold text-[var(--text)]">Order overview</h2>
          <div className="mt-5 grid gap-4">
            {cartItemsDetailed.map(({ product, quantity, lineTotal }) => (
              <div key={product.id} className="flex items-center justify-between rounded-[20px] border border-[var(--line)] bg-white/70 p-4">
                <div>
                  <p className="font-bold text-[var(--text)]">{product.name}</p>
                  <p className="text-sm text-[var(--text-muted)]">{quantity} × ₹{product.price}</p>
                </div>
                <p className="font-black text-[var(--brand-strong)]">₹{lineTotal}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="story-card p-6">
          <h2 className="display-font text-3xl font-bold text-[var(--text)]">Next steps</h2>
          <div className="mt-6 grid gap-4">
            <div className="rounded-[20px] bg-[var(--bg-soft)] p-4">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Payable total</p>
              <p className="mt-2 text-3xl font-black text-[var(--brand-strong)]">₹{cartTotal}</p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">Discount applied: {Math.round(discount * 100)}%</p>
            </div>

            <div className="rounded-[20px] border border-[var(--line)] bg-white/70 p-4 text-sm leading-7 text-[var(--text-muted)]">
              {requiresPrescription
                ? 'This cart contains at least one prescription-based medicine. After address entry, the order will move into prescription upload and admin approval.'
                : 'This cart can continue to address selection and then directly into payment once the order is generated.'}
            </div>

            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => navigate('/address')} className="button-primary">
                Continue
              </button>
              <Link to="/cart" className="button-secondary">
                Back to Cart
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
};

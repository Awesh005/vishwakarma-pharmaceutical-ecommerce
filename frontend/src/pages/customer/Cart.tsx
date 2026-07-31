import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';

export const Cart = () => {
  const navigate = useNavigate();
  const { cartItemsDetailed, cartSubtotal, discount, cartTotal, updateCartQuantity, removeFromCart } = useStore();

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="Cart"
        title="Review your selected medicines."
        description="Update quantities, check discount eligibility, and move into the checkout flow with the current live cart state."
        actions={<Link to="/products" className="button-secondary">Continue Shopping</Link>}
      />

      <section className="section-wrap mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="story-card p-6">
          {cartItemsDetailed.length === 0 ? (
            <div className="flex min-h-72 flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--brand-strong)]">
                <ShoppingBag size={28} />
              </div>
              <h2 className="display-font mt-5 text-3xl font-bold text-[var(--text)]">Your cart is empty</h2>
              <p className="mt-3 max-w-md text-sm leading-7 text-[var(--text-muted)]">
                Add medicines from the catalogue to begin a full checkout, prescription, and order tracking flow.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {cartItemsDetailed.map(({ product, quantity, lineTotal }) => (
                <article key={product.id} className="rounded-[16px] md:rounded-[24px] border border-[var(--line)] bg-white/70 p-3 md:p-4">
                  <div className="flex gap-3 md:gap-4 items-center">
                    <img src={product.image} alt={product.name} className="h-16 w-16 md:h-24 md:w-28 rounded-[12px] md:rounded-[20px] object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{product.category}</p>
                      <h3 className="display-font mt-0.5 md:mt-1 text-sm md:text-2xl font-bold text-[var(--text)] line-clamp-1">{product.name}</h3>
                      <p className="mt-0.5 md:mt-1 text-xs md:text-sm text-[var(--text-muted)]">{product.bottleSize} · ₹{product.price}</p>
                    </div>
                    <div className="flex items-center gap-2 md:gap-3 shrink-0">
                      <button type="button" onClick={() => updateCartQuantity(product.id, quantity - 1)} className="rounded-full border border-[var(--line)] p-1.5 md:p-2">
                        <Minus size={14} />
                      </button>
                      <span className="min-w-6 md:min-w-8 text-center text-xs md:text-sm font-bold">{quantity}</span>
                      <button type="button" onClick={() => updateCartQuantity(product.id, quantity + 1)} className="rounded-full border border-[var(--line)] p-1.5 md:p-2">
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm md:text-lg font-black text-[var(--brand-strong)]">₹{lineTotal}</p>
                      <button type="button" onClick={() => removeFromCart(product.id)} className="mt-1 md:mt-2 inline-flex items-center gap-1 text-[10px] md:text-sm font-semibold text-rose-700">
                        <Trash2 size={12} />
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="story-card h-fit p-6">
          <h2 className="display-font text-3xl font-bold text-[var(--text)]">Cart Summary</h2>
          <div className="mt-6 grid gap-4">
            <div className="flex items-center justify-between text-sm text-[var(--text-muted)]">
              <span>Subtotal</span>
              <span>₹{cartSubtotal}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-[var(--text-muted)]">
              <span>Discount</span>
              <span>{Math.round(discount * 100)}%</span>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--line)] pt-4 text-lg font-black text-[var(--brand-strong)]">
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            disabled={!cartItemsDetailed.length}
            className="button-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-50"
          >
            Proceed to Checkout
          </button>
        </aside>
      </section>
    </div>
  );
};

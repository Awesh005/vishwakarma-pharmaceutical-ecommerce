import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const OrderSuccess = () => {
  const { currentOrder } = useStore();

  return (
    <div className="page-shell pb-6">
      <section className="section-wrap pt-12">
        <div className="story-card mx-auto max-w-3xl p-8 text-center md:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--brand-strong)]">
            <CheckCircle2 size={38} />
          </div>
          <h1 className="display-font mt-6 text-5xl font-bold text-[var(--text)]">Order successful</h1>
          <p className="mt-4 text-sm leading-7 text-[var(--text-muted)] md:text-base">
            {currentOrder
              ? `Payment has been recorded for ${currentOrder.orderNumber}. The order is now visible in My Orders and the admin payments dashboard.`
              : 'Payment has been recorded and the order is ready for tracking.'}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/my-orders" className="button-primary">My Orders</Link>
            <Link to="/products" className="button-secondary">Shop More</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

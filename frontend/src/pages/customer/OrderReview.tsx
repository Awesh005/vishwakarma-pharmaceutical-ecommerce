import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';

export const OrderReview = () => {
  const navigate = useNavigate();
  const { currentOrder, createOrderFromCart, getProductById } = useStore();

  const order = currentOrder ?? createOrderFromCart();

  if (!order) {
    return (
      <div className="page-shell pb-6">
        <PageIntro
          eyebrow="Order Review"
          title="No order ready for review."
          description="Add items to the cart and move through checkout to generate an order."
          actions={<Link to="/products" className="button-primary">Browse Products</Link>}
        />
      </div>
    );
  }

  const canPay = order.status === 'Approved' || order.status === 'Awaiting Payment';

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="Order Review"
        title={`Order ${order.orderNumber}`}
        description="Prescription upload is mandatory before payment for restricted medicines. Payment unlocks only after admin approval."
      />

      <section className="section-wrap mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="story-card p-6">
          <div className="grid gap-4">
            {order.items.map((item) => {
              const product = getProductById(item.productId);
              return (
                <div key={item.productId} className="rounded-[20px] border border-[var(--line)] bg-white/70 p-4">
                  <p className="font-bold text-[var(--text)]">{product?.name ?? `Product #${item.productId}`}</p>
                  <p className="text-sm text-[var(--text-muted)]">{item.quantity} x ₹{item.unitPrice}</p>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="story-card p-6">
          <div className="rounded-[24px] bg-[var(--bg-soft)] p-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Current status</p>
            <p className="mt-2 text-3xl font-black text-[var(--brand-strong)]">{order.status}</p>
            <p className="mt-3 text-sm text-[var(--text-muted)]">Total payable: ₹{order.total}</p>
          </div>

          {canPay ? (
            <button type="button" onClick={() => navigate('/payment')} className="button-primary mt-6 w-full">
              Proceed to Payment
            </button>
          ) : null}

          {order.status === 'Pending Prescription' ? (
            <button type="button" onClick={() => navigate(`/orders/${order.id}/upload-prescription`)} className="button-primary mt-6 w-full">
              Upload Prescription
            </button>
          ) : null}

          {order.status === 'Pending Approval' ? (
            <p className="mt-6 rounded-[20px] border border-[var(--line)] bg-white/70 p-4 text-sm leading-7 text-[var(--text-muted)]">
              Prescription uploaded. Admin approval is required before payment becomes available.
            </p>
          ) : null}

          {order.status === 'Cancelled' ? (
            <p className="mt-6 rounded-[20px] border border-rose-200 bg-rose-50 p-4 text-sm leading-7 text-rose-700">
              This order is cancelled. Rejected prescriptions are cancelled automatically.
            </p>
          ) : null}
        </aside>
      </section>
    </div>
  );
};

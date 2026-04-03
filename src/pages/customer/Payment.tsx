import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';
import { Payment as PaymentType } from '../../types';

const methods: PaymentType['method'][] = ['UPI', 'Card', 'Cash', 'Net Banking'];

export const Payment = () => {
  const navigate = useNavigate();
  const { currentOrder, recordPayment, saveCheckoutDraft } = useStore();
  const [method, setMethod] = useState<PaymentType['method']>('UPI');

  const canPay = currentOrder?.status === 'Approved' || currentOrder?.status === 'Awaiting Payment';

  const handlePay = () => {
    if (!currentOrder || !canPay) return;
    saveCheckoutDraft({ paymentMethod: method });
    recordPayment(currentOrder.id, method);
    navigate('/order-success');
  };

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="Payment"
        title="Complete payment after approval."
        description="Prescription-based orders remain locked until admin approval. Users cannot pay before that status change."
      />

      <section className="section-wrap mt-8">
        <div className="story-card mx-auto max-w-3xl p-6 md:p-8">
          <div className="grid gap-4">
            {methods.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setMethod(item)}
                className={`rounded-[22px] border p-4 text-left font-semibold transition ${
                  method === item ? 'border-transparent bg-[var(--surface-dark)] text-white' : 'border-[var(--line)] bg-white/70 text-[var(--text)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {!canPay ? (
            <div className="mt-6 rounded-[20px] border border-[var(--line)] bg-white/70 p-4 text-sm leading-7 text-[var(--text-muted)]">
              Payment is locked until the order is approved. If prescription is missing, upload it first from the order page.
            </div>
          ) : null}

          <button type="button" onClick={handlePay} disabled={!currentOrder || !canPay} className="button-primary mt-6 w-full disabled:opacity-50">
            Pay ₹{currentOrder?.total ?? 0}
          </button>

          <Link to="/my-orders" className="button-secondary mt-3 w-full">
            Back to My Orders
          </Link>
        </div>
      </section>
    </div>
  );
};

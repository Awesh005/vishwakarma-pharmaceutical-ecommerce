import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';

export const AddressSelection = () => {
  const navigate = useNavigate();
  const { checkoutDraft, saveCheckoutDraft, cartItemsDetailed } = useStore();
  const [address, setAddress] = useState(checkoutDraft.address);
  const [notes, setNotes] = useState(checkoutDraft.notes);

  const requiresPrescription = cartItemsDetailed.some((item) => item.product.prescriptionRequired);

  const handleContinue = () => {
    saveCheckoutDraft({ address, notes, requiresPrescription });
    navigate(requiresPrescription ? '/prescription' : '/order-review');
  };

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="Address"
        title="Confirm delivery details."
        description="Store the address and order notes before the cart is converted into an order."
      />

      <section className="section-wrap mt-8">
        <div className="story-card mx-auto max-w-4xl p-6 md:p-8">
          <div className="grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text)]">Delivery Address</label>
              <textarea
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                rows={5}
                className="w-full rounded-[24px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
                placeholder="Enter complete delivery address"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text)]">Order Notes</label>
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={4}
                className="w-full rounded-[24px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
                placeholder="Optional notes for packing or dispatch"
              />
            </div>

            <button type="button" onClick={handleContinue} className="button-primary w-fit" disabled={!address.trim()}>
              Save and Continue
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

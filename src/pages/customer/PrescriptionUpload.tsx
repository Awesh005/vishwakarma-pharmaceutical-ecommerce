import { ChangeEvent, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { UploadCloud } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';

export const PrescriptionUpload = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const {
    cartItemsDetailed,
    createOrderFromCart,
    attachPrescriptionToOrder,
    currentOrder,
    getOrderById,
    getProductById,
    saveCheckoutDraft,
    setSelectedOrderId,
  } = useStore();
  const [selectedFileName, setSelectedFileName] = useState('');

  const orderFromRoute = orderId ? getOrderById(Number(orderId)) : null;
  const activeOrder = orderFromRoute ?? currentOrder;
  const prescriptionItems = useMemo(() => {
    if (activeOrder) {
      return activeOrder.items
        .map((item) => {
          const product = getProductById(item.productId);
          return product ? { product, quantity: item.quantity } : null;
        })
        .filter((item) => item && item.product.prescriptionRequired);
    }

    return cartItemsDetailed.filter((item) => item.product.prescriptionRequired);
  }, [activeOrder, cartItemsDetailed, getProductById]);

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setSelectedFileName(file.name);
    saveCheckoutDraft({
      prescriptionFileName: file.name,
      prescriptionPreview: URL.createObjectURL(file),
      requiresPrescription: true,
    });
  };

  const handleContinue = () => {
    const order = activeOrder ?? createOrderFromCart();
    if (!order || !selectedFileName) return;

    setSelectedOrderId(order.id);
    attachPrescriptionToOrder(order.id, {
      fileName: selectedFileName,
      imageUrl: `https://picsum.photos/seed/${encodeURIComponent(selectedFileName)}/800/600`,
    });
    navigate(`/orders/${order.id}`);
  };

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="Upload Prescription"
        title="Upload prescription before payment."
        description="The customer cannot proceed to payment until the prescription is uploaded and approved by admin."
      />

      <section className="section-wrap mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="story-card p-6 md:p-8">
          <label className="flex min-h-80 cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed border-[var(--line-strong)] bg-white/65 p-8 text-center">
            <div className="flex h-18 w-18 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--brand-strong)]">
              <UploadCloud size={28} />
            </div>
            <h2 className="display-font mt-5 text-3xl font-bold text-[var(--text)]">Upload PDF or image</h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-[var(--text-muted)]">
              Accepted in demo flow as a locally tracked file reference. Status moves to Pending Approval immediately after submit.
            </p>
            <input type="file" accept=".pdf,image/*" className="hidden" onChange={handleUpload} />
            <span className="button-secondary mt-6">Choose File</span>
          </label>
        </div>

        <aside className="story-card p-6">
          <h2 className="display-font text-3xl font-bold text-[var(--text)]">Prescription items</h2>
          <div className="mt-5 grid gap-3">
            {prescriptionItems.map((item) => (
              <div key={item!.product.id} className="rounded-[20px] border border-[var(--line)] bg-white/70 p-4">
                <p className="font-bold text-[var(--text)]">{item!.product.name}</p>
                <p className="text-sm text-[var(--text-muted)]">{item!.quantity} unit(s) requiring review</p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm text-[var(--text-muted)]">
            Selected file: <span className="font-semibold text-[var(--text)]">{selectedFileName || 'None'}</span>
          </p>

          <button type="button" onClick={handleContinue} disabled={!selectedFileName} className="button-primary mt-6 w-full disabled:opacity-50">
            Submit for Approval
          </button>
        </aside>
      </section>
    </div>
  );
};

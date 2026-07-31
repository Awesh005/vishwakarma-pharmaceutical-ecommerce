import { ChangeEvent, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { UploadCloud, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';
import { uploadPrescriptionFile } from '../../firebase/storage';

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
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const orderFromRoute = orderId ? getOrderById(orderId) : null;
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

    setSelectedFile(file);
    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
    
    saveCheckoutDraft({
      prescriptionFileName: file.name,
      prescriptionPreview: localUrl,
      requiresPrescription: true,
    });
  };

  const handleContinue = async () => {
    const order = activeOrder ?? await createOrderFromCart();
    if (!order || !selectedFile) return;

    try {
      setUploading(true);
      // Upload to Firebase Storage
      const firebaseBucketUrl = await uploadPrescriptionFile(selectedFile, order.id);
      
      // Update Firestore Order via Context API
      await attachPrescriptionToOrder(order.id, {
        fileName: selectedFile.name,
        imageUrl: firebaseBucketUrl,
      });

      setSelectedOrderId(order.id);
      navigate(`/orders/${order.id}`);
    } catch (e) {
      console.error("Failed to upload prescription", e);
      alert("There was an error uploading your prescription. Please try again.");
    } finally {
      setUploading(false);
    }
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
            Selected file: <span className="font-semibold text-[var(--text)]">{selectedFile?.name || 'None'}</span>
          </p>

          <button type="button" onClick={handleContinue} disabled={!selectedFile || uploading} className="button-primary mt-6 w-full disabled:opacity-50">
            {uploading ? 'Uploading to Server...' : 'Submit for Approval'}
          </button>
        </aside>
      </section>
    </div>
  );
};

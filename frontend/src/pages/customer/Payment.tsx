import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';
import { Payment as PaymentType } from '../../types';
import { QrCode, Truck, ShieldCheck, Info } from 'lucide-react';

const methods = [
  { id: 'Cash' as PaymentType['method'], label: 'Cash on Delivery (COD)', desc: 'Pay securely when DTDC or India Post delivers your parcel.' },
  { id: 'UPI' as PaymentType['method'], label: 'Pay via UPI QR Code', desc: 'Scan our official QR Code from your UPI App and pay instantly.' }
];

export const Payment = () => {
  const navigate = useNavigate();
  const { currentOrder, recordPayment, saveCheckoutDraft } = useStore();
  const [method, setMethod] = useState<PaymentType['method']>('Cash');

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
        eyebrow="Payment Mode"
        title="Select how you want to pay."
        description="We ship via trusted partners like DTDC and India Post for COD and PREPAID parcels."
      />

      <section className="section-wrap mt-8">
        <div className="story-card mx-auto max-w-3xl p-6 md:p-8">
          <div className="grid gap-4 md:grid-cols-2 mb-8">
            {methods.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMethod(item.id)}
                className={`rounded-[24px] border-2 p-6 text-left transition-all duration-300 ${
                  method === item.id 
                    ? 'border-[var(--brand)] bg-[var(--surface-strong)] shadow-[0_4px_24px_rgba(31,107,82,0.12)]' 
                    : 'border-[var(--line)] bg-white/70 hover:border-[var(--line-strong)]'
                }`}
              >
                <div className={`mb-4 w-12 h-12 rounded-full flex items-center justify-center ${method === item.id ? 'bg-[var(--brand)] text-white' : 'bg-[var(--bg-soft)] text-[var(--text-muted)]'}`}>
                   {item.id === 'Cash' ? <Truck size={24} /> : <QrCode size={24} />}
                </div>
                <h3 className="font-bold text-lg text-[var(--text)]">{item.label}</h3>
                <p className={`mt-2 text-sm leading-6 ${method === item.id ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'}`}>{item.desc}</p>
              </button>
            ))}
          </div>

          <div className="rounded-3xl border border-[var(--line)] bg-white p-6 md:p-10 mb-8 flex flex-col md:flex-row gap-8 items-center">
             <div className="flex-1">
                <h3 className="text-2xl font-black display-font text-[var(--text)] mb-2">
                  Order Total: <span className="text-[var(--brand-strong)]">₹{currentOrder?.total ?? 0}</span>
                </h3>
                
                {method === 'Cash' ? (
                  <div className="mt-4 p-4 rounded-2xl bg-blue-50 text-blue-800 text-sm leading-6 flex items-start gap-3">
                    <Info className="shrink-0 mt-0.5" size={18} />
                    <p>For Cash on Delivery, please hand over exactly <strong>₹{currentOrder?.total ?? 0}</strong> to the delivery agent. The parcel will be dispatched as soon as the admin confirms it.</p>
                  </div>
                ) : (
                  <div className="mt-4">
                     <p className="text-sm text-[var(--text-muted)] mb-4">Open Google Pay, PhonePe, or Paytm and scan the QR code to confirm your order.</p>
                     <div className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 bg-green-50 text-green-700 rounded-full">
                       <ShieldCheck size={16} /> Secure Payment Verified
                     </div>
                  </div>
                )}
             </div>
             
             {method === 'UPI' && (
                <div className="shrink-0 bg-white p-4 rounded-[28px] border-2 border-[var(--brand)] shadow-xl relative fade-up">
                  {/* Fake QR code for display */}
                  <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=vishwakarma@ybl&pn=Vishwakarma&am=${currentOrder?.total ?? 0}`} alt="UPI QR Code" className="w-48 h-48 rounded-xl" />
                  <div className="text-center mt-3 text-xs font-bold text-[var(--text-muted)] tracking-wider uppercase">Scan with any UPI app</div>
                </div>
             )}
             
             {method === 'Cash' && (
               <div className="shrink-0 opacity-50 fade-up">
                 <Truck size={100} strokeWidth={1} />
               </div>
             )}
          </div>

          {!canPay ? (
            <div className="mt-6 rounded-[20px] border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700 text-center">
              Payment is locked until the order is approved. If prescription is missing, upload it first from the order page.
            </div>
          ) : (
            <button type="button" onClick={handlePay} className="button-primary w-full text-lg !py-4 shadow-xl shadow-[var(--brand)]/20">
              {method === 'Cash' ? 'Confirm COD Order' : 'I have successfully paid via UPI'}
            </button>
          )}

          <Link to="/my-orders" className="button-secondary mt-4 w-full">
            Back to My Orders
          </Link>
        </div>
      </section>
    </div>
  );
};

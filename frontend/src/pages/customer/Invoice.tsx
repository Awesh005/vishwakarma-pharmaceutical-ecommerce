import { useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

// Convert number to words (Indian format)
const numberToWords = (num: number): string => {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  if (num === 0) return 'Zero';
  
  const convert = (n: number): string => {
    if (n < 20) return ones[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
    if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' + convert(n % 100) : '');
    if (n < 100000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 ? ' ' + convert(n % 1000) : '');
    if (n < 10000000) return convert(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 ? ' ' + convert(n % 100000) : '');
    return convert(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 ? ' ' + convert(n % 10000000) : '');
  };

  const rupees = Math.floor(num);
  const paise = Math.round((num - rupees) * 100);
  let result = convert(rupees) + ' Rupees';
  if (paise > 0) result += ' and ' + convert(paise) + ' Paise';
  return result + ' Only';
};

export const Invoice = () => {
  const { id } = useParams();
  const { getOrderById, getProductById } = useStore();
  const { user } = useAuth();
  const printRef = useRef<HTMLDivElement>(null);

  const order = getOrderById(id as string);

  if (!order) {
    return (
      <div className="page-shell pb-6">
        <div className="section-wrap pt-8">
          <div className="story-card p-8 text-center">
            <h1 className="display-font text-2xl font-bold">Invoice not found</h1>
            <Link to="/my-orders" className="button-primary mt-4 inline-block">Back to Orders</Link>
          </div>
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const invoiceDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  });

  const discountAmount = order.subtotal * order.discountRate;

  return (
    <div className="page-shell pb-6">
      {/* Back button - hidden on print */}
      <div className="section-wrap pt-4 md:pt-6 print:hidden">
        <Link to={`/orders/${order.id}`} className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-[var(--text-muted)]">
          <ArrowLeft size={14} />
          Back to Order
        </Link>
      </div>

      {/* Print Button - hidden on print */}
      <div className="section-wrap mt-4 print:hidden flex justify-center">
        <button onClick={handlePrint} className="button-primary gap-2">
          <Printer size={16} />
          Print / Save PDF
        </button>
      </div>

      {/* INVOICE BODY */}
      <div ref={printRef} className="section-wrap mt-4 md:mt-6 max-w-[700px] mx-auto">
        <div className="bg-white border border-[var(--line)] rounded-xl md:rounded-2xl shadow-lg p-5 md:p-10 print:shadow-none print:border-none print:p-0 print:rounded-none">
          
          {/* Header */}
          <div className="text-center border-b-2 border-[var(--surface-dark)] pb-5 mb-6">
            <div className="inline-block border border-[var(--surface-dark)] rounded px-3 py-0.5 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-[var(--surface-dark)] mb-3">
              Estimate / Bill
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-[var(--text)] leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Vishwakarma Pharmaceutical<br />and Company Pvt. Ltd.
            </h1>
            <p className="mt-2 text-[10px] md:text-xs text-[var(--text-muted)] leading-5">
              Gait, Bishrampur, Palamu, Jharkhand (India) — Pin 822124<br />
              vishwakarmapharmaceuticalcompany@gmail.com<br />
              9470384186 | 7631852093 | 9572511728 | 8340889862
            </p>
          </div>

          {/* Bill Info Row */}
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="bg-[var(--surface-dark)] text-white rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider opacity-70">Bill / Ref. No.</p>
              <p className="font-bold text-sm mt-0.5">{order.orderNumber}</p>
            </div>
            <div className="bg-[#f5f5f0] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Date</p>
              <p className="font-bold text-sm mt-0.5 text-[var(--text)]">{invoiceDate}</p>
            </div>
          </div>

          {/* Patient / Address Row */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="border border-[var(--line)] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Patient / Customer</p>
              <p className="font-bold text-sm mt-0.5 text-[var(--text)]">{user?.name || '—'}</p>
            </div>
            <div className="border border-[var(--line)] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Address</p>
              <p className="font-medium text-xs mt-0.5 text-[var(--text)] line-clamp-2">{order.address || '—'}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[var(--surface-dark)] text-white">
                  <th className="px-3 py-2.5 text-left font-bold text-[10px] md:text-xs uppercase tracking-wider rounded-tl-lg">Sl. No.</th>
                  <th className="px-3 py-2.5 text-left font-bold text-[10px] md:text-xs uppercase tracking-wider">E.H. Medicine</th>
                  <th className="px-3 py-2.5 text-center font-bold text-[10px] md:text-xs uppercase tracking-wider">Qty.</th>
                  <th className="px-3 py-2.5 text-right font-bold text-[10px] md:text-xs uppercase tracking-wider">Rate</th>
                  <th className="px-3 py-2.5 text-right font-bold text-[10px] md:text-xs uppercase tracking-wider rounded-tr-lg">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, index) => {
                  const product = getProductById(item.productId);
                  const lineTotal = item.unitPrice * item.quantity;
                  return (
                    <tr key={item.productId} className="border-b border-[var(--line)]">
                      <td className="px-3 py-3 text-[var(--text-muted)] text-xs">{String(index + 1).padStart(2, '0')}</td>
                      <td className="px-3 py-3 font-medium text-[var(--text)] text-xs md:text-sm">{product?.name ?? `Product`}</td>
                      <td className="px-3 py-3 text-center text-[var(--text-muted)] text-xs">{product?.bottleSize ? `${item.quantity} × ${product.bottleSize}` : item.quantity}</td>
                      <td className="px-3 py-3 text-right text-[var(--text-muted)] text-xs">₹{item.unitPrice.toFixed(2)}</td>
                      <td className="px-3 py-3 text-right font-semibold text-[var(--text)] text-xs">₹{lineTotal.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>

              {/* Totals */}
              <tfoot>
                <tr className="border-t border-[var(--line)]">
                  <td colSpan={4} className="px-3 py-2.5 text-right text-xs font-semibold text-[var(--text)]">Total</td>
                  <td className="px-3 py-2.5 text-right text-xs font-bold text-[var(--text)]">₹{order.subtotal.toFixed(2)}</td>
                </tr>
                {order.discountRate > 0 && (
                  <tr>
                    <td colSpan={4} className="px-3 py-2 text-right text-xs text-[var(--text-muted)]">Less ({(order.discountRate * 100).toFixed(0)}%)</td>
                    <td className="px-3 py-2 text-right text-xs text-[var(--text-muted)]">– ₹{discountAmount.toFixed(2)}</td>
                  </tr>
                )}
                <tr className="bg-[#f5f5f0]">
                  <td colSpan={4} className="px-3 py-3 text-right font-bold text-sm text-[var(--text)]">Gross Amount</td>
                  <td className="px-3 py-3 text-right font-black text-base text-[var(--brand-strong)]">₹{order.total.toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Amount in Words */}
          <div className="mt-4 text-xs text-[var(--text-muted)] italic">
            Amount in words: <strong className="text-[var(--text)] not-italic">{numberToWords(order.total)}</strong>
          </div>

          {/* Signature Section */}
          <div className="mt-10 flex justify-between items-end border-t border-dashed border-[var(--line)] pt-6">
            <div className="text-xs text-[var(--text-muted)]">
              <p className="font-semibold uppercase tracking-wider">E. & O.E.</p>
            </div>
            <div className="text-center">
              <div className="w-40 border-b border-[var(--text-muted)] mb-1"></div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Signature of Receiver</p>
            </div>
          </div>

          {/* Footer Note */}
          <p className="mt-6 text-[9px] text-center text-[var(--text-muted)] leading-4">
            This is a computer-generated invoice. For any queries, contact us at vishwakarmapharmaceuticalcompany@gmail.com
          </p>
        </div>
      </div>
    </div>
  );
};

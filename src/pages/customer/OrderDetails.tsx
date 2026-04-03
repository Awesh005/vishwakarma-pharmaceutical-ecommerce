import { Link, useNavigate, useParams } from 'react-router-dom';
import { Download, FileUp, XCircle } from 'lucide-react';
import { PageIntro } from '../../components/common/PageIntro';
import { useStore } from '../../context/StoreContext';

export const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    getOrderById,
    getProductById,
    getPrescriptionByOrderId,
    cancelOrder,
    setSelectedOrderId,
  } = useStore();

  const order = getOrderById(Number(id));
  const prescription = order ? getPrescriptionByOrderId(order.id) : undefined;

  if (!order) {
    return (
      <div className="page-shell pb-6">
        <PageIntro
          eyebrow="Order Details"
          title="Order not found."
          description="Select an order from My Orders to review its details."
          actions={<Link to="/my-orders" className="button-primary">Back to Orders</Link>}
        />
      </div>
    );
  }

  const canCancel = !['Paid', 'Packed', 'Shipped', 'Delivered', 'Cancelled'].includes(order.status);
  const canPay = order.status === 'Approved' || order.status === 'Awaiting Payment';
  const needsPrescription = order.status === 'Pending Prescription' || (!prescription && order.status !== 'Awaiting Payment');

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="Order Details"
        title={order.orderNumber}
        description="Review status, line items, prescription progress, invoice access, and available order actions."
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
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Status</p>
            <p className="mt-2 text-3xl font-black text-[var(--brand-strong)]">{order.status}</p>
            <p className="mt-3 text-sm text-[var(--text-muted)]">Total ₹{order.total}</p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">{order.address}</p>
          </div>

          <div className="mt-5 grid gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="button-secondary w-full"
            >
              <Download size={16} />
              Download Invoice
            </button>

            {needsPrescription ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedOrderId(order.id);
                  navigate(`/orders/${order.id}/upload-prescription`);
                }}
                className="button-primary w-full"
              >
                <FileUp size={16} />
                Upload Prescription
              </button>
            ) : null}

            {canPay ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedOrderId(order.id);
                  navigate('/payment');
                }}
                className="button-primary w-full"
              >
                Proceed to Payment
              </button>
            ) : null}

            {canCancel ? (
              <button type="button" onClick={() => cancelOrder(order.id)} className="button-secondary w-full">
                <XCircle size={16} />
                Cancel Order
              </button>
            ) : null}
          </div>

          <div className="mt-5 rounded-[20px] border border-[var(--line)] bg-white/70 p-4 text-sm leading-7 text-[var(--text-muted)]">
            {prescription
              ? `Prescription status: ${prescription.status}.`
              : 'No prescription uploaded for this order yet.'}
            {order.status === 'Approved' ? ' Payment is enabled now.' : ''}
            {order.status === 'Pending Approval' ? ' Payment stays locked until admin approval.' : ''}
          </div>
        </aside>
      </section>
    </div>
  );
};

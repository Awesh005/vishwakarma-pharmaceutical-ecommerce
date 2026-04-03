import { Link } from 'react-router-dom';
import { Download, Eye, FileUp, XCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';

export const MyOrders = () => {
  const { customerOrders, getPrescriptionByOrderId, cancelOrder, setSelectedOrderId } = useStore();

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="My Orders"
        title="Track and manage every order."
        description="View past orders, open order details, upload missing prescriptions, download demo invoices, cancel unpaid orders, and continue to payment when approval is complete."
      />

      <section className="section-wrap mt-8">
        <div className="grid gap-4">
          {customerOrders.length === 0 ? (
            <div className="story-card p-8 text-center">
              <h2 className="display-font text-3xl font-bold text-[var(--text)]">No orders yet</h2>
              <p className="mt-3 text-sm text-[var(--text-muted)]">Start shopping to generate your first tracked order.</p>
            </div>
          ) : (
            customerOrders.map((order) => {
              const prescription = getPrescriptionByOrderId(order.id);
              const canCancel = !['Paid', 'Packed', 'Shipped', 'Delivered', 'Cancelled'].includes(order.status);
              const canPay = order.status === 'Approved' || order.status === 'Awaiting Payment';
              const needsPrescription = order.status === 'Pending Prescription' || (!prescription && order.status !== 'Awaiting Payment');

              return (
                <article key={order.id} className="story-card p-6">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{order.orderNumber}</p>
                      <h2 className="display-font mt-1 text-3xl font-bold text-[var(--text)]">{order.status}</h2>
                      <p className="mt-2 text-sm text-[var(--text-muted)]">Total ₹{order.total} · {new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        to={`/orders/${order.id}`}
                        onClick={() => setSelectedOrderId(order.id)}
                        className="button-secondary"
                      >
                        <Eye size={16} />
                        Details
                      </Link>
                      <button type="button" onClick={() => window.print()} className="button-secondary">
                        <Download size={16} />
                        Invoice
                      </button>
                      {needsPrescription ? (
                        <Link
                          to={`/orders/${order.id}/upload-prescription`}
                          onClick={() => setSelectedOrderId(order.id)}
                          className="button-primary"
                        >
                          <FileUp size={16} />
                          Upload Prescription
                        </Link>
                      ) : null}
                      {canPay ? (
                        <Link
                          to="/payment"
                          onClick={() => setSelectedOrderId(order.id)}
                          className="button-primary"
                        >
                          Proceed to Payment
                        </Link>
                      ) : null}
                      {canCancel ? (
                        <button type="button" onClick={() => cancelOrder(order.id)} className="button-secondary">
                          <XCircle size={16} />
                          Cancel
                        </button>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};

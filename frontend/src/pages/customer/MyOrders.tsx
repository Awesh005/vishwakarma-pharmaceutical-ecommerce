import { Link } from 'react-router-dom';
import { Eye, FileText, FileUp, XCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';

export const MyOrders = () => {
  const { customerOrders, getPrescriptionByOrderId, cancelOrder, setSelectedOrderId } = useStore();

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="My Orders"
        title="Track and manage every order."
        description="View past orders, upload prescriptions, download invoices, and continue to payment."
      />

      <section className="section-wrap mt-5 md:mt-8">
        <div className="grid gap-3 md:gap-4">
          {customerOrders.length === 0 ? (
            <div className="story-card p-6 md:p-8 text-center">
              <h2 className="display-font text-xl md:text-3xl font-bold text-[var(--text)]">No orders yet</h2>
              <p className="mt-2 md:mt-3 text-xs md:text-sm text-[var(--text-muted)]">Start shopping to generate your first tracked order.</p>
            </div>
          ) : (
            customerOrders.map((order) => {
              const prescription = getPrescriptionByOrderId(order.id);
              const canCancel = !['Paid', 'Packed', 'Shipped', 'Delivered', 'Cancelled'].includes(order.status);
              const canPay = order.status === 'Approved' || order.status === 'Awaiting Payment';
              const needsPrescription = order.status === 'Pending Prescription' || (!prescription && order.status !== 'Awaiting Payment');

              return (
                <article key={order.id} className="story-card p-4 md:p-6">
                  <div className="flex flex-col gap-3 md:gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{order.orderNumber}</p>
                      <h2 className="display-font mt-0.5 md:mt-1 text-lg md:text-3xl font-bold text-[var(--text)]">{order.status}</h2>
                      <p className="mt-1 md:mt-2 text-xs md:text-sm text-[var(--text-muted)]">₹{order.total} · {new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 md:gap-3">
                      <Link
                        to={`/orders/${order.id}`}
                        onClick={() => setSelectedOrderId(order.id)}
                        className="button-secondary !py-2 !px-3 md:!py-3 md:!px-4 text-xs md:text-sm"
                      >
                        <Eye size={14} />
                        Details
                      </Link>
                      <Link to={`/orders/${order.id}/invoice`} className="button-secondary !py-2 !px-3 md:!py-3 md:!px-4 text-xs md:text-sm">
                        <FileText size={14} />
                        Invoice
                      </Link>
                      {needsPrescription ? (
                        <Link
                          to={`/orders/${order.id}/upload-prescription`}
                          onClick={() => setSelectedOrderId(order.id)}
                          className="button-primary !py-2 !px-3 md:!py-3 md:!px-4 text-xs md:text-sm"
                        >
                          <FileUp size={14} />
                          Upload Prescription
                        </Link>
                      ) : null}
                      {canPay ? (
                        <Link
                          to="/payment"
                          onClick={() => setSelectedOrderId(order.id)}
                          className="button-primary !py-2 !px-3 md:!py-3 md:!px-4 text-xs md:text-sm"
                        >
                          Pay Now
                        </Link>
                      ) : null}
                      {canCancel ? (
                        <button type="button" onClick={() => cancelOrder(order.id)} className="button-secondary !py-2 !px-3 md:!py-3 md:!px-4 text-xs md:text-sm text-red-600 border-red-200">
                          <XCircle size={14} />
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

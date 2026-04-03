import { AdminLayout } from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';
import { OrderStatus } from '../../types';

const statuses: OrderStatus[] = ['Pending Prescription', 'Pending Approval', 'Approved', 'Rejected', 'Awaiting Payment', 'Paid', 'Packed', 'Shipped', 'Delivered'];

export const AdminOrders = () => {
  const { orders, updateOrderStatus, setSelectedOrderId } = useStore();

  return (
    <AdminLayout
      title="Orders"
      description="Review every order and update its status in place. Customer order pages reflect these changes immediately."
    >
      <section className="grid gap-4">
        {orders.map((order) => (
          <article key={order.id} className="story-card p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{order.orderNumber}</p>
                <h2 className="display-font mt-2 text-3xl font-bold text-[var(--text)]">{order.status}</h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">₹{order.total} · {order.address}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={order.status}
                  onChange={(event) => updateOrderStatus(order.id, event.target.value as OrderStatus)}
                  className="rounded-full border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                <button type="button" onClick={() => setSelectedOrderId(order.id)} className="button-secondary">
                  Focus
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </AdminLayout>
  );
};

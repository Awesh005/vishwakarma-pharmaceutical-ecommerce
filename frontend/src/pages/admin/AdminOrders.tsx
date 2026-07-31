import { useState } from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';
import { OrderStatus, Order } from '../../types';
import { Truck, Save } from 'lucide-react';

const statuses: OrderStatus[] = ['Pending Prescription', 'Pending Approval', 'Approved', 'Rejected', 'Awaiting Payment', 'Paid', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];

export const AdminOrders = () => {
  const { orders, updateOrder, setSelectedOrderId } = useStore();

  const handleTrackingUpdate = async (orderId: string, form: any) => {
    await updateOrder(orderId, {
      courierName: form.courierName,
      trackingNumber: form.trackingNumber,
      estimatedDelivery: form.estimatedDelivery,
      status: 'Shipped',
      shippedAt: new Date().toISOString()
    });
  };

  return (
    <AdminLayout
      title="Orders"
      description="Review every order, update statuses, and inject tracking details for shipped orders."
    >
      <section className="grid gap-4">
        {orders.map((order) => (
          <OrderCard 
            key={order.id} 
            order={order} 
            updateOrder={updateOrder} 
            setSelectedOrderId={setSelectedOrderId} 
            handleTrackingUpdate={handleTrackingUpdate}
          />
        ))}
      </section>
    </AdminLayout>
  );
};

const OrderCard = ({ order, updateOrder, setSelectedOrderId, handleTrackingUpdate }: any) => {
  const [showTrackingForm, setShowTrackingForm] = useState(false);
  const [trackForm, setTrackForm] = useState({
    courierName: order.courierName || '',
    trackingNumber: order.trackingNumber || '',
    estimatedDelivery: order.estimatedDelivery || ''
  });

  const handleStatusChange = (newStatus: OrderStatus) => {
    if (newStatus === 'Shipped' && !order.trackingNumber) {
      setShowTrackingForm(true);
    } else {
      const updates: any = { status: newStatus };
      if (newStatus === 'Delivered') updates.deliveredAt = new Date().toISOString();
      updateOrder(order.id, updates);
      setShowTrackingForm(false);
    }
  };

  return (
    <article className="story-card p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{order.orderNumber}</p>
          <h2 className="display-font mt-2 text-3xl font-bold text-[var(--text)]">{order.status}</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">₹{order.total} · {order.address}</p>
          {order.trackingNumber && (
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
              <Truck size={12} />
              {order.courierName}: {order.trackingNumber}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={order.status}
            onChange={(event) => handleStatusChange(event.target.value as OrderStatus)}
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

      {showTrackingForm && (
        <div className="mt-6 rounded-2xl bg-[var(--bg-soft)] p-5 border border-[var(--line)] fade-up">
          <h4 className="font-bold text-[var(--text)] mb-3 flex items-center gap-2">
            <Truck size={16} /> Enter Tracking Details
          </h4>
          <div className="grid gap-3 md:grid-cols-3">
            <input 
              placeholder="Courier Name (e.g. Delhivery)" 
              value={trackForm.courierName}
              onChange={e => setTrackForm({...trackForm, courierName: e.target.value})}
              className="rounded-xl border border-[var(--line)] bg-white px-4 py-2.5 text-sm outline-none"
            />
            <input 
              placeholder="Tracking AWB" 
              value={trackForm.trackingNumber}
              onChange={e => setTrackForm({...trackForm, trackingNumber: e.target.value})}
              className="rounded-xl border border-[var(--line)] bg-white px-4 py-2.5 text-sm outline-none"
            />
            <input 
              placeholder="Est. Delivery (e.g. 5 May)" 
              value={trackForm.estimatedDelivery}
              onChange={e => setTrackForm({...trackForm, estimatedDelivery: e.target.value})}
              className="rounded-xl border border-[var(--line)] bg-white px-4 py-2.5 text-sm outline-none"
            />
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={() => setShowTrackingForm(false)} className="text-sm font-semibold text-[var(--text-muted)]">Cancel</button>
            <button 
              type="button" 
              onClick={() => {
                handleTrackingUpdate(order.id, trackForm);
                setShowTrackingForm(false);
              }}
              className="button-primary !py-2 !px-4 !text-sm"
            >
              <Save size={14} /> Save & Ship
            </button>
          </div>
        </div>
      )}
    </article>
  );
};

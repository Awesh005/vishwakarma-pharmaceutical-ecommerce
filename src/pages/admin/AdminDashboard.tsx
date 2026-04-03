import { Activity, CreditCard, Package, ShieldCheck, Users } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';

export const AdminDashboard = () => {
  const { orders, prescriptions, products, customers, payments } = useStore();

  const metrics = [
    { title: 'Total Orders', value: orders.length, icon: Activity },
    { title: 'Pending Prescriptions', value: prescriptions.filter((item) => item.status === 'Pending Approval').length, icon: ShieldCheck },
    { title: 'Products', value: products.length, icon: Package },
    { title: 'Customers', value: customers.length, icon: Users },
    { title: 'Payments', value: payments.filter((item) => item.status === 'Paid').length, icon: CreditCard },
  ];

  return (
    <AdminLayout
      title="Dashboard"
      description="A live admin overview driven by the same state used by the customer storefront."
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {metrics.map(({ title, value, icon: Icon }) => (
          <article key={title} className="story-card p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--brand-strong)]">
              <Icon size={20} />
            </div>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{title}</p>
            <p className="mt-2 text-4xl font-black text-[var(--brand-strong)]">{value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <div className="story-card p-6">
          <h2 className="display-font text-3xl font-bold text-[var(--text)]">Recent Orders</h2>
          <div className="mt-5 grid gap-3">
            {orders.slice(0, 5).map((order) => (
              <div key={order.id} className="rounded-[20px] border border-[var(--line)] bg-white/70 p-4">
                <p className="font-bold text-[var(--text)]">{order.orderNumber}</p>
                <p className="text-sm text-[var(--text-muted)]">{order.status} · ₹{order.total}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="story-card p-6">
          <h2 className="display-font text-3xl font-bold text-[var(--text)]">Operational Notes</h2>
          <div className="mt-5 grid gap-3 text-sm leading-7 text-[var(--text-muted)]">
            <p className="rounded-[20px] bg-[var(--bg-soft)] p-4">Product CRUD updates the storefront catalogue immediately.</p>
            <p className="rounded-[20px] bg-[var(--bg-soft)] p-4">Prescription approvals move customer orders toward payment readiness.</p>
            <p className="rounded-[20px] bg-[var(--bg-soft)] p-4">Paid orders and stock movement feed the payments and reports screens.</p>
          </div>
        </div>
      </section>
    </AdminLayout>
  );
};

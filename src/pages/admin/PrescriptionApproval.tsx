import { AdminLayout } from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';

export const PrescriptionApproval = () => {
  const { prescriptions, reviewPrescription } = useStore();

  return (
    <AdminLayout
      title="Prescription Approval"
      description="Approve or reject uploaded prescriptions. The related customer order updates as soon as you act here."
    >
      <section className="grid gap-4">
        {prescriptions.map((prescription) => (
          <article key={prescription.id} className="story-card p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Order #{prescription.orderId}</p>
                <h2 className="display-font mt-2 text-3xl font-bold text-[var(--text)]">{prescription.fileName}</h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{prescription.status}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => reviewPrescription(prescription.id, 'Approved')} className="button-primary">
                  Approve
                </button>
                <button type="button" onClick={() => reviewPrescription(prescription.id, 'Rejected')} className="button-secondary">
                  Reject
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </AdminLayout>
  );
};

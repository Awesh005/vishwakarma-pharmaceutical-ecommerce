import { useState } from 'react';
import { X } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';

export const PrescriptionApproval = () => {
  const { prescriptions, reviewPrescription } = useStore();
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  return (
    <AdminLayout
      title="Prescription Approval"
      description="Approve or reject uploaded prescriptions. The related customer order updates as soon as you act here."
    >
      <section className="grid gap-6">
        {prescriptions.map((prescription) => (
          <article key={prescription.id} className="story-card p-4 md:p-6 border-l-4 border-l-[var(--brand)]">
            <div className="flex flex-col gap-4 md:gap-6 lg:flex-row lg:items-start lg:justify-between">
              
              <div className="flex gap-4 md:gap-6 items-start">
                 <button 
                   type="button"
                   onClick={() => setLightboxImg(prescription.imageUrl)}
                   className="shrink-0 w-24 h-32 md:w-32 md:h-40 rounded-xl overflow-hidden border border-[var(--line-strong)] hover:shadow-xl hover:border-[var(--brand)] transition group relative bg-[var(--bg-soft)] cursor-pointer"
                 >
                    <img src={prescription.imageUrl} alt="Prescription" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white text-[10px] md:text-xs font-bold px-2 py-1 md:px-3 border border-white/50 rounded-full backdrop-blur-sm">Click to Enlarge</span>
                    </div>
                 </button>
                 
                 <div className="py-1 md:py-2">
                   <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.22em] text-[var(--brand)]">Order #{prescription.orderId}</p>
                   <h2 className="display-font mt-1 md:mt-2 text-sm md:text-xl font-bold text-[var(--text)] break-all">{prescription.fileName}</h2>
                   <span className={`inline-block mt-2 md:mt-3 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold ${prescription.status === 'Approved' ? 'bg-green-100 text-green-700' : prescription.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                      {prescription.status}
                   </span>
                 </div>
              </div>

              <div className="flex flex-wrap gap-2 md:gap-3 py-1 md:py-2 items-center">
                {prescription.status === 'Pending Approval' ? (
                  <>
                     <button type="button" onClick={() => reviewPrescription(prescription.id, 'Approved')} className="button-primary bg-green-600 hover:bg-green-700 border-none px-4 md:px-6 text-xs md:text-sm">
                       Approve
                     </button>
                     <button type="button" onClick={() => reviewPrescription(prescription.id, 'Rejected')} className="button-secondary text-red-600 border-red-200 hover:bg-red-50 px-4 md:px-6 text-xs md:text-sm">
                       Reject
                     </button>
                  </>
                ) : (
                   <div className="text-xs md:text-sm font-semibold text-[var(--text-muted)] italic px-4">
                      Already {prescription.status}
                   </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* ===== FULLSCREEN LIGHTBOX ===== */}
      {lightboxImg && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-pointer animate-page-in"
          onClick={() => setLightboxImg(null)}
        >
          <button 
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/20 transition z-10"
          >
            <X size={20} />
          </button>
          <img 
            src={lightboxImg} 
            alt="Prescription Full View" 
            className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </AdminLayout>
  );
};

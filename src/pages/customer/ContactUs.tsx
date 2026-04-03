import { Mail, MapPin, Phone } from 'lucide-react';
import { PageIntro } from '../../components/common/PageIntro';

export const ContactUs = () => (
  <div className="page-shell pb-6">
    <PageIntro
      eyebrow="Contact"
      title="Reach the company directly."
      description="The contact page now matches the storefront design language and presents the core business details in a cleaner, more professional layout."
    />

    <section className="section-wrap mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="story-card p-6 md:p-8">
        <h2 className="display-font text-4xl font-bold text-[var(--text)]">Company Information</h2>
        <div className="mt-6 grid gap-4 text-sm leading-7 text-[var(--text-muted)]">
          <div className="flex items-start gap-3 rounded-[22px] border border-[var(--line)] bg-white/70 p-4">
            <MapPin size={18} className="mt-1 text-[var(--brand-strong)]" />
            <p>SBGRI045, Guri, Bishrampur, Daltonganj, Palamau, Jharkhand, India - 822124</p>
          </div>
          <div className="flex items-center gap-3 rounded-[22px] border border-[var(--line)] bg-white/70 p-4">
            <Phone size={18} className="text-[var(--brand-strong)]" />
            <p>9470364198, 6201098249, 9570611735, 6366689562</p>
          </div>
          <div className="flex items-center gap-3 rounded-[22px] border border-[var(--line)] bg-white/70 p-4">
            <Mail size={18} className="text-[var(--brand-strong)]" />
            <p>vishwakarmapharmaceuticalcompa@gmail.com</p>
          </div>
        </div>
      </div>

      <div className="story-card p-6 md:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Registration</p>
        <h2 className="display-font mt-2 text-4xl font-bold text-[var(--text)]">Business snapshot</h2>
        <div className="mt-6 grid gap-4">
          <div className="rounded-[22px] bg-[var(--bg-soft)] p-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Company Name</p>
            <p className="mt-2 text-lg font-bold text-[var(--text)]">VISHWAKARMA PHARMACEUTICAL AND COMPANY PVT. LTD.</p>
          </div>
          <div className="rounded-[22px] bg-[var(--bg-soft)] p-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">CIN</p>
            <p className="mt-2 text-lg font-bold text-[var(--text)]">U86903JH2025PTC026444</p>
          </div>
          <div className="rounded-[22px] bg-[var(--bg-soft)] p-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Support</p>
            <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
              Use the admin dashboard for order handling and customer management, while customers can now use the redesigned storefront for browsing and checkout.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

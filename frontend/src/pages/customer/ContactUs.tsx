import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageIntro } from '../../components/common/PageIntro';

export const ContactUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call for now
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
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
              <MapPin size={18} className="mt-1 text-[var(--brand-strong)] shrink-0" />
              <p>SBGRI045, Guri, Bishrampur, Daltonganj, Palamau, Jharkhand, India - 822124</p>
            </div>
            <div className="flex items-center gap-3 rounded-[22px] border border-[var(--line)] bg-white/70 p-4">
              <Phone size={18} className="text-[var(--brand-strong)] shrink-0" />
              <p>9470364198, 6201098249, 9570611735, 6366689562</p>
            </div>
            <div className="flex items-center gap-3 rounded-[22px] border border-[var(--line)] bg-white/70 p-4 overflow-hidden">
              <Mail size={18} className="text-[var(--brand-strong)] shrink-0" />
              <p className="break-all">vishwakarmapharmaceuticalcompa@gmail.com</p>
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

      {/* Enquiry Form */}
      <section className="section-wrap mt-6 md:mt-8">
        <div className="story-card p-6 md:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Get in Touch</p>
            <h2 className="display-font mt-2 text-3xl md:text-4xl font-bold text-[var(--text)]">Send an Enquiry</h2>
            <p className="mt-2 md:mt-3 text-sm leading-7 text-[var(--text-muted)]">
              Have a question about our products, bulk orders, or dealership? Fill out the form below and our team will get back to you shortly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5 md:gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-muted)] ml-1">Full Name</label>
              <input type="text" id="name" required className="w-full rounded-2xl border border-[var(--line)] bg-white px-5 py-3.5 text-sm outline-none transition focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/10" placeholder="rohan" />
            </div>
            <div className="space-y-2">
              <label htmlFor="phone" className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-muted)] ml-1">Phone Number</label>
              <input type="tel" id="phone" required className="w-full rounded-2xl border border-[var(--line)] bg-white px-5 py-3.5 text-sm outline-none transition focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/10" placeholder="+91 9876543210" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label htmlFor="email" className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-muted)] ml-1">Email Address</label>
              <input type="email" id="email" required className="w-full rounded-2xl border border-[var(--line)] bg-white px-5 py-3.5 text-sm outline-none transition focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/10" placeholder="rohan@example.com" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label htmlFor="message" className="text-xs font-bold uppercase tracking-[0.1em] text-[var(--text-muted)] ml-1">Message</label>
              <textarea id="message" required rows={4} className="w-full rounded-2xl border border-[var(--line)] bg-white px-5 py-3.5 text-sm outline-none transition focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/10 resize-none" placeholder="How can we help you?"></textarea>
            </div>
            <div className="md:col-span-2 mt-2">
              <button type="submit" disabled={isSubmitting || isSubmitted} className="button-primary w-full md:w-auto">
                {isSubmitting ? 'Sending...' : isSubmitted ? 'Message Sent!' : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

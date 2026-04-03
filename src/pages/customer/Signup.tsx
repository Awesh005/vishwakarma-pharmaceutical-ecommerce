import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';

export const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useStore();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  const handleSignup = () => {
    if (!form.name.trim() || !form.email.trim()) return;
    signup(form);
    navigate('/');
  };

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="Signup"
        title="Create a customer account."
        description="Customer signup now creates a reusable profile that appears in the admin customers view and links future orders to the same person."
      />

      <section className="section-wrap mt-8">
        <div className="story-card mx-auto max-w-2xl p-6 md:p-8">
          <div className="grid gap-4">
            <input
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              placeholder="Full name"
              className="rounded-[22px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
            />
            <input
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              type="email"
              placeholder="Email"
              className="rounded-[22px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
            />
            <input
              value={form.phone}
              onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
              placeholder="Phone"
              className="rounded-[22px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
            />
            <button type="button" onClick={handleSignup} className="button-primary w-full">
              Create Account
            </button>
          </div>

          <p className="mt-5 text-sm text-[var(--text-muted)]">
            Already registered? <Link to="/login" className="font-semibold text-[var(--brand-strong)]">Login</Link>
          </p>
        </div>
      </section>
    </div>
  );
};

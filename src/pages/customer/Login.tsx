import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { PageIntro } from '../../components/common/PageIntro';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useStore();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handleLogin = () => {
    if (!email.trim()) return;
    login({ email, name });
    navigate('/');
  };

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="Login"
        title="Return to your account."
        description="This login now binds directly to the local customer store used by cart, orders, checkout, and admin customer views."
      />

      <section className="section-wrap mt-8">
        <div className="story-card mx-auto max-w-2xl p-6 md:p-8">
          <div className="grid gap-4">
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Name"
              className="rounded-[22px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
            />
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              placeholder="Email"
              className="rounded-[22px] border border-[var(--line)] bg-white/80 px-4 py-4 text-sm outline-none"
            />
            <button type="button" onClick={handleLogin} className="button-primary w-full">
              Login
            </button>
          </div>

          <p className="mt-5 text-sm text-[var(--text-muted)]">
            Need an account? <Link to="/signup" className="font-semibold text-[var(--brand-strong)]">Create one</Link>
          </p>
        </div>
      </section>
    </div>
  );
};

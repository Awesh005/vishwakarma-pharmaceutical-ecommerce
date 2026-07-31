import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, Leaf, ArrowRight } from 'lucide-react';
import { registerUser } from '../../api/auth';

export const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) return;
    try {
      setLoading(true);
      setError('');
      await registerUser(form.email, form.password, form.name, form.phone);
      navigate('/');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] md:min-h-[calc(100vh-120px)] w-full items-center justify-center p-3 md:p-8">
      <div className="fade-up relative w-full max-w-5xl overflow-hidden rounded-[1.5rem] md:rounded-[2rem] bg-white/70 shadow-2xl backdrop-blur-xl border border-white/40 flex flex-col-reverse md:flex-row">
        
        {/* Left Side: Visual */}
        <div className="hidden flex-1 bg-[#1a4433] md:block relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620288627223-53302f4e8c74?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#154c3b] via-[#1f6b52]/80 to-transparent mix-blend-multiply"></div>
          
          <div className="relative h-full flex flex-col justify-start p-16 text-white/90">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md text-white shadow-xl mb-6">
              <Leaf size={24} />
            </div>
            <h2 className="display-font text-4xl font-bold text-white mb-4 leading-tight">Join Our <br/>Community</h2>
            <p className="text-white/80 leading-relaxed text-sm max-w-sm">
              Create an account to manage your prescriptions, track orders, and experience the pure essence of Electro Homoeopathy treatments.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="flex-1 px-5 py-8 md:px-14 md:py-12 flex flex-col justify-center relative z-10">
          <div className="mb-5 md:mb-8 text-center md:text-left">
            <h1 className="display-font text-2xl md:text-3xl font-bold text-[var(--text)] tracking-tight">Create Account</h1>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Fill in your details to get started.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-[var(--brand)] transition-colors">
                <User size={18} />
              </div>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                type="text"
                placeholder="Full Name"
                className="w-full rounded-[1.1rem] border border-[var(--line)] bg-white/50 pl-11 pr-4 py-3 text-sm outline-none transition-all focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/10"
                required
              />
            </div>

            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-[var(--brand)] transition-colors">
                <Mail size={18} />
              </div>
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                type="email"
                placeholder="Email Address"
                className="w-full rounded-[1.1rem] border border-[var(--line)] bg-white/50 pl-11 pr-4 py-3 text-sm outline-none transition-all focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/10"
                required
              />
            </div>

            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-[var(--brand)] transition-colors">
                <Phone size={18} />
              </div>
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                type="tel"
                placeholder="Phone Number (Optional)"
                className="w-full rounded-[1.1rem] border border-[var(--line)] bg-white/50 pl-11 pr-4 py-3 text-sm outline-none transition-all focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/10"
              />
            </div>

            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-[var(--brand)] transition-colors">
                <Lock size={18} />
              </div>
              <input
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                type="password"
                placeholder="Password"
                className="w-full rounded-[1.1rem] border border-[var(--line)] bg-white/50 pl-11 pr-4 py-3 text-sm outline-none transition-all focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/10"
                required
              />
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600 border border-red-100 flex items-center gap-2 fade-up">
                 <span className="block w-1.5 h-1.5 rounded-full bg-red-600"></span>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-[1.1rem] bg-[linear-gradient(135deg,#1f6b52_0%,#154c3b_100%)] px-4 py-3.5 font-bold text-white shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 mt-2"
            >
              {loading ? 'Creating Account...' : 'Sign Up'}
              {!loading && <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--text-muted)]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[var(--brand)] hover:text-[var(--brand-strong)] transition-colors">
              Sign In
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

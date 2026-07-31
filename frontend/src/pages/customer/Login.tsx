import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Leaf, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { loginUser } from '../../api/auth';

export const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    try {
      setLoading(true);
      setError('');
      await loginUser(email, password);
      navigate('/');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] md:min-h-[calc(100vh-120px)] w-full items-center justify-center p-3 md:p-8">
      <div className="fade-up relative w-full max-w-5xl overflow-hidden rounded-[1.5rem] md:rounded-[2rem] bg-white/70 shadow-2xl backdrop-blur-xl border border-white/40 flex flex-col md:flex-row">
        
        {/* Left Side: Form */}
        <div className="flex-1 px-5 py-8 md:px-16 md:py-16 flex flex-col justify-center relative z-10">
          <div className="mb-6 md:mb-10 text-center md:text-left">
            <div className="inline-flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-xl md:rounded-2xl bg-[linear-gradient(135deg,#1f6b52_0%,#154c3b_100%)] text-white shadow-xl mb-4 md:mb-6">
              <Leaf size={20} />
            </div>
            <h1 className="display-font text-2xl md:text-4xl font-bold text-[var(--text)] tracking-tight">Welcome Back</h1>
            <p className="mt-2 md:mt-3 text-xs md:text-sm text-[var(--text-muted)] leading-relaxed">
              Login to access your orders, track prescriptions, and manage your treatments.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-[var(--brand)] transition-colors">
                <Mail size={18} />
              </div>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Email Address"
                className="w-full rounded-[1.2rem] border border-[var(--line)] bg-white/50 pl-11 pr-4 py-3.5 text-sm outline-none transition-all focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/10"
                required
              />
            </div>

            <div className="relative group">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-[var(--brand)] transition-colors">
                <Lock size={18} />
              </div>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full rounded-[1.2rem] border border-[var(--line)] bg-white/50 pl-11 pr-12 py-3.5 text-sm outline-none transition-all focus:border-[var(--brand)] focus:ring-4 focus:ring-[var(--brand)]/10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 focus:outline-none transition-colors"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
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
              className="group flex w-full items-center justify-center gap-2 rounded-[1.2rem] bg-[linear-gradient(135deg,#1f6b52_0%,#154c3b_100%)] px-4 py-3.5 font-bold text-white shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {loading ? 'Logging in...' : 'Sign In'}
              {!loading && <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-[var(--text-muted)]">
            Don't have an account?{' '}
            <Link to="/signup" className="font-semibold text-[var(--brand)] hover:text-[var(--brand-strong)] transition-colors">
              Create an account
            </Link>
          </p>
        </div>

        {/* Right Side: Visual */}
        <div className="hidden flex-1 bg-[var(--surface-dark)] md:block relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542841791-09e4cfe344f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#154c3b] via-[#1f6b52]/80 to-transparent mix-blend-multiply"></div>
          
          <div className="relative h-full flex flex-col justify-end p-16 text-white/90">
            <h2 className="display-font text-3xl font-bold text-white mb-4">Electro Homoeopathy</h2>
            <p className="text-white/80 leading-relaxed text-sm max-w-sm">
              Discover the power of natural healing. Our medicines are prepared through spagyric methods to ensure maximum efficacy without harmful side effects.
            </p>
            <div className="mt-8 flex gap-2">
               <span className="h-1.5 w-8 rounded-full bg-white/80"></span>
               <span className="h-1.5 w-1.5 rounded-full bg-white/30"></span>
               <span className="h-1.5 w-1.5 rounded-full bg-white/30"></span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export const Footer = () => (
  <footer className="mt-16 px-3 pb-4 md:px-5">
    <div className="section-wrap overflow-hidden rounded-[32px] bg-[var(--surface-dark)] text-white shadow-[0_30px_80px_rgba(20,40,32,0.2)]">
      <div className="grid gap-10 px-6 py-10 md:grid-cols-[1.6fr_1fr_1fr] md:px-10">
        <div className="space-y-4">
          <p className="pill w-fit border-white/12 bg-white/8 text-white">Trusted Since 2026</p>
          <h2 className="display-font text-3xl font-bold leading-tight md:text-4xl">
            Traditional formulations, presented with a cleaner storefront.
          </h2>
          <p className="max-w-xl text-sm leading-7 text-white/72">
            Vishwakarma Pharmaceutical and Company Pvt. Ltd. supplies electro homoeopathic medicines across India with a focus on reliable packaging, clear product access, and patient-first care.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-white/58">Quick Links</h3>
          <div className="grid gap-3 text-sm text-white/82">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-white/58">Contact</h3>
          <div className="grid gap-3 text-sm text-white/82">
            <p className="flex items-center gap-3"><Mail size={16} /> vishwakarmapharmaceuticalcompa@gmail.com</p>
            <p className="flex items-center gap-3"><Phone size={16} /> +91 9470364198</p>
            <p className="flex items-start gap-3"><MapPin size={16} className="mt-0.5" /> Delivery support across India</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-4 text-xs uppercase tracking-[0.24em] text-white/46 md:px-10">
        © 2026 Vishwakarma Pharmaceutical. All rights reserved.
      </div>
    </div>
  </footer>
);

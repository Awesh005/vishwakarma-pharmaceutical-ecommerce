import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export const Footer = () => (
  <footer className="pb-20 md:pb-0 bg-[var(--surface-dark)] text-white">
    <div className="section-wrap overflow-hidden">
      <div className="grid grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr] gap-6 gap-y-6 px-5 py-6 md:px-10 md:py-6">

        {/* Brand */}
        <div className="col-span-2 lg:col-span-1 space-y-2.5">
          <p className="pill w-fit border-white/12 bg-white/8 text-white text-[9px] md:text-[10px]">Trusted Since 2026</p>
          <h2 className="display-font text-lg md:text-xl font-bold leading-snug">
            Vishwakarma Pharma
          </h2>
          <p className="max-w-xs text-xs leading-5 text-white/65">
            Electro homoeopathic medicines across India — reliable packaging, clear access, patient-first care.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-2.5">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/50">Quick Links</h3>
          <div className="flex flex-col gap-1.5 text-xs text-white/80">
            <Link to="/" className="hover:text-white transition w-fit">Home</Link>
            <Link to="/products" className="hover:text-white transition w-fit">Products</Link>
            <Link to="/about" className="hover:text-white transition w-fit">About</Link>
            <Link to="/contact" className="hover:text-white transition w-fit">Contact</Link>
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-2.5">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/50">Contact</h3>
          <div className="flex flex-col gap-1.5 text-xs text-white/80">
            <p className="flex items-center gap-2">
              <Mail size={12} className="shrink-0 text-white/55" />
              <span className="break-all">vishwakarmapharmaceuticalcompa@gmail.com</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone size={12} className="shrink-0 text-white/55" /> +91 9470364198
            </p>
            <p className="flex items-start gap-2">
              <MapPin size={12} className="mt-0.5 shrink-0 text-white/55" /> Delivery support across India
            </p>
          </div>
        </div>

        {/* Delivery Partners */}
        <div className="col-span-2 lg:col-span-1 space-y-2.5">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/50">Delivery Partners</h3>
          <div className="flex items-center gap-2 flex-wrap">
            <a
              href="https://www.dtdc.com/in/"
              target="_blank"
              rel="noreferrer"
              className="w-14 h-9 md:w-16 md:h-10 rounded-lg bg-white flex items-center justify-center p-1.5 overflow-hidden hover:shadow-lg hover:scale-105 transition"
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFOERdH_jhZ1M_o6dMzGo5zqIVK995B0hyxQ&s"
                alt="DTDC"
                className="max-w-full max-h-full object-contain"
              />
            </a>
            <a
              href="https://www.indiapost.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="w-14 h-9 md:w-16 md:h-10 rounded-lg bg-white flex items-center justify-center p-1.5 overflow-hidden hover:shadow-lg hover:scale-105 transition"
            >
              <img
                src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgyE5GVmnBOyQiy0AveMpnPmeiJhLjLZld_-aEpgH9KpT_YSedoqnMagbtR3uP0KZvo0iiGqgESWSetBUgwwL1z-frzblwInOhqxyrcGUztjB4cB5k0dHbR_0pcj4JCX3Gzzs26LOfMFdyG1nuI7sWt4UbLCrVEhXvwX5uStq1r2PaofAqlM0a4tZ-aPhI/s2620/India%20Post%20Dak%20Sewa%20Jan%20Sewa%20New%20Logo%20Final.png"
                alt="India Post"
                className="max-w-full max-h-full object-contain"
              />
            </a>
            <a
              href="https://www.dhl.com/in-en/home.html"
              target="_blank"
              rel="noreferrer"
              className="w-14 h-9 md:w-16 md:h-10 rounded-lg bg-white flex items-center justify-center p-1.5 overflow-hidden hover:shadow-lg hover:scale-105 transition"
            >
              <img
                src="https://hatstore.imgix.net/DHLEXPRESS.jpg"
                alt="DHL Express"
                className="max-w-full max-h-full object-contain"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-2.5 md:px-10 md:py-3 flex flex-col md:flex-row items-center justify-between gap-1.5 text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/40">
        <span>© 2026 Vishwakarma Pharmaceutical. All rights reserved.</span>
        <span className="normal-case tracking-normal text-white/45">
          Designed & Developed by{' '}
          <a
            href="https://bnintelhub.com"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-white/65 hover:text-white transition"
          >
            BN Intelhub Pvt Ltd
          </a>
        </span>
      </div>
    </div>
  </footer>
);
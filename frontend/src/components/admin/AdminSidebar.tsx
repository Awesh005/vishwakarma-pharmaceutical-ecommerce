import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { BarChart3, Box, ChevronDown, ClipboardList, CreditCard, LayoutDashboard, PackagePlus, Pill, ReceiptText, ShieldCheck, Users } from 'lucide-react';

const adminLinks = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/products', label: 'Products', icon: Pill },
  { to: '/admin/add-product', label: 'Add Product', icon: PackagePlus },
  { to: '/admin/orders', label: 'Orders', icon: ClipboardList },
  { to: '/admin/prescriptions', label: 'Prescription Approval', icon: ShieldCheck },
  { to: '/admin/payments', label: 'Payments', icon: CreditCard },
  { to: '/admin/stock', label: 'Stock', icon: Box },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
];

export const AdminSidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <aside>
      {/* Mobile: Collapsible dropdown */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between rounded-2xl border border-green-100/80 bg-white/80 px-5 py-4 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-600 text-white">
              <ReceiptText size={16} />
            </div>
            <span className="display-font text-lg font-bold text-[var(--text)]">Admin Panel</span>
          </div>
          <ChevronDown size={18} className={`text-[var(--text-muted)] transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <nav className="mt-2 rounded-2xl border border-green-100/80 bg-white/90 p-2 shadow-lg grid grid-cols-3 gap-1.5 fade-up">
            {adminLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-center transition ${
                    isActive
                      ? 'bg-green-600 text-white shadow'
                      : 'text-gray-600 hover:bg-green-50'
                  }`
                }
              >
                <Icon size={18} />
                <span className="text-[10px] font-bold leading-tight">{label}</span>
              </NavLink>
            ))}
          </nav>
        )}
      </div>

      {/* Desktop: Classic sidebar */}
      <div className="hidden lg:block glass-panel h-fit rounded-[32px] border border-green-100/80 bg-white/80 p-5">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-600 text-white shadow-sm">
            <ReceiptText size={18} />
          </div>
          <div>
            <p className="display-font text-xl font-bold text-[var(--text)]">Admin Panel</p>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)]">Operations Desk</p>
          </div>
        </div>

        <nav className="grid gap-2">
          {adminLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition duration-300 ${
                  isActive
                    ? 'bg-green-600 text-white shadow font-medium'
                    : 'bg-transparent text-gray-700 hover:bg-green-100 hover:text-green-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full transition duration-300 ${
                      isActive ? 'bg-white' : 'bg-transparent group-hover:bg-green-300'
                    }`}
                  />
                  <Icon size={16} className="relative z-10 shrink-0" />
                  <span className="relative z-10">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

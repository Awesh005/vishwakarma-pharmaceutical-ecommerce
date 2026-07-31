import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ChevronDown,
  Home,
  Leaf,
  LogOut,
  Menu,
  Package,
  Pill,
  ShoppingCart,
  User,
  UserCircle2,
  X,
} from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { useAuth } from "../../context/AuthContext";
import { logoutUser } from "../../firebase/auth";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
];

const bottomTabs = [
  { to: "/", label: "Home", icon: Home },
  { to: "/products", label: "Products", icon: Pill },
  { to: "/cart", label: "Cart", icon: ShoppingCart },
  { to: "/my-orders", label: "Orders", icon: Package },
  { to: "/my-profile", label: "Profile", icon: User },
];

export const Navbar = () => {
  const { user } = useAuth();
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Hide bottom bar on login/signup pages
  const hideBottomBar = ['/login', '/signup'].includes(location.pathname);

  return (
    <>
      {/* ===== TOP NAVBAR ===== */}
      <header className="sticky top-0 z-40 px-3 pt-3 md:px-5">
        <nav className="section-wrap flex items-center justify-between rounded-[28px] border border-green-100/80 bg-white/85 px-4 py-3 shadow-[0_18px_48px_rgba(32,47,39,0.1)] backdrop-blur-md md:px-6">
          <Link to="/" className="flex items-center gap-2 md:gap-3">
            <div className="flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#1f6b52_0%,#154c3b_100%)] text-white shadow-[0_14px_34px_rgba(31,107,82,0.24)]">
              <Leaf size={18} />
            </div>
            <div>
              <p className="display-font text-sm font-bold leading-none text-[var(--text)] md:text-xl">
                Vishwakarma Pharma
              </p>
              <p className="hidden text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--text-muted)] sm:block">
                Electro Homoeopathic Care
              </p>
            </div>
          </Link>

          {/* Desktop nav pills */}
          <div className="hidden items-center gap-2 rounded-full border border-green-100 bg-green-50/70 p-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm transition duration-300 ${
                    isActive
                      ? "bg-green-600 text-white shadow font-medium"
                      : "bg-transparent text-gray-700 hover:bg-green-100 hover:text-green-800"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            {/* Desktop Account Dropdown */}
            {user ? (
              <div className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setAccountOpen((current) => !current)}
                  className="inline-flex items-center gap-2 rounded-full border border-green-100 bg-transparent px-4 py-2 text-sm text-gray-700 transition duration-300 hover:bg-green-100 hover:text-green-800"
                >
                  <UserCircle2 size={16} />
                  My Account
                  <ChevronDown size={14} />
                </button>
                {accountOpen ? (
                  <div className="absolute right-0 mt-3 min-w-52 rounded-[22px] border border-green-100 bg-white p-2 shadow-lg">
                    <Link
                      to="/my-profile"
                      onClick={() => setAccountOpen(false)}
                      className="block rounded-2xl px-4 py-3 text-sm text-gray-700 transition duration-300 hover:bg-green-100 hover:text-green-800"
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/my-orders"
                      onClick={() => setAccountOpen(false)}
                      className="block rounded-2xl px-4 py-3 text-sm text-gray-700 transition duration-300 hover:bg-green-100 hover:text-green-800"
                    >
                      My Orders
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logoutUser();
                        setAccountOpen(false);
                      }}
                      className="block w-full rounded-2xl px-4 py-3 text-left text-sm text-gray-700 transition duration-300 hover:bg-green-100 hover:text-green-800"
                    >
                      Logout
                    </button>
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden rounded-full border border-green-100 bg-transparent px-4 py-2 text-sm text-gray-700 transition duration-300 hover:bg-green-100 hover:text-green-800 lg:inline-flex"
              >
                Login
              </Link>
            )}

            {user?.role === 'admin' ? (
              <Link
                to="/admin"
                className="hidden rounded-full border border-green-100 bg-transparent px-4 py-2 text-sm text-gray-700 transition duration-300 hover:bg-green-100 hover:text-green-800 md:inline-flex"
              >
                Admin
              </Link>
            ) : null}

            {/* Desktop Cart */}
            <Link
              to="/cart"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white shadow transition duration-300 hover:bg-green-700"
            >
              <ShoppingCart size={16} />
              Cart
            </Link>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-2xl border border-green-100 text-[var(--text)]"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* ===== MOBILE SLIDE-OVER MENU ===== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          {/* Panel */}
          <div className="absolute right-0 top-0 bottom-0 w-[80%] max-w-xs bg-white shadow-2xl flex flex-col animate-slide-in-right">
            {/* Close Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--line)]">
              <p className="display-font text-lg font-bold text-[var(--text)]">Menu</p>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="h-9 w-9 flex items-center justify-center rounded-full bg-[var(--bg-soft)] text-[var(--text)]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Nav Links */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3.5 text-[15px] font-semibold transition ${
                      isActive
                        ? "bg-green-600 text-white shadow"
                        : "text-gray-700 hover:bg-green-50"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="my-3 border-t border-[var(--line)]" />

              {user ? (
                <>
                  <NavLink to="/my-profile" onClick={() => setMobileMenuOpen(false)} className="block rounded-2xl px-4 py-3.5 text-[15px] font-semibold text-gray-700 hover:bg-green-50">
                    My Profile
                  </NavLink>
                  <NavLink to="/my-orders" onClick={() => setMobileMenuOpen(false)} className="block rounded-2xl px-4 py-3.5 text-[15px] font-semibold text-gray-700 hover:bg-green-50">
                    My Orders
                  </NavLink>
                  {user.role === 'admin' && (
                    <NavLink to="/admin" onClick={() => setMobileMenuOpen(false)} className="block rounded-2xl px-4 py-3.5 text-[15px] font-bold text-green-700 hover:bg-green-50">
                      ⚙️ Admin Panel
                    </NavLink>
                  )}
                </>
              ) : (
                <NavLink to="/login" onClick={() => setMobileMenuOpen(false)} className="block rounded-2xl px-4 py-3.5 text-[15px] font-semibold text-gray-700 hover:bg-green-50">
                  Login / Sign Up
                </NavLink>
              )}
            </div>

            {/* Bottom Logout */}
            {user && (
              <div className="px-4 py-4 border-t border-[var(--line)]">
                <button
                  type="button"
                  onClick={() => {
                    logoutUser();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===== MOBILE BOTTOM TAB BAR (App-like) ===== */}
      {!hideBottomBar && (
        <nav className="mobile-bottom-bar fixed bottom-0 left-0 right-0 z-50 md:hidden">
          <div className="flex items-center justify-around bg-white/95 backdrop-blur-xl border-t border-[var(--line)] px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
            {bottomTabs.map(({ to, label, icon: Icon }) => {
              const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
              return (
                <NavLink
                  key={to}
                  to={to}
                  className="flex flex-col items-center py-2 px-1 min-w-[56px]"
                >
                  <div className={`flex items-center justify-center w-10 h-7 rounded-full transition-all duration-300 ${isActive ? 'bg-green-100' : ''}`}>
                    <Icon size={20} className={`transition-colors duration-300 ${isActive ? 'text-green-600' : 'text-gray-400'}`} strokeWidth={isActive ? 2.5 : 1.8} />
                  </div>
                  <span className={`text-[10px] mt-0.5 font-semibold transition-colors duration-300 ${isActive ? 'text-green-700' : 'text-gray-400'}`}>
                    {label}
                  </span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
};

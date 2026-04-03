import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ChevronDown,
  Leaf,
  Pill,
  ShoppingCart,
  UserCircle2,
} from "lucide-react";
import { useStore } from "../../context/StoreContext";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  
  { to: "/contact", label: "Contact" },
];

export const Navbar = () => {
  const { user, logout } = useStore();
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-5">
      <nav className="section-wrap flex items-center justify-between rounded-[28px] border border-green-100/80 bg-white/85 px-4 py-3 shadow-[0_18px_48px_rgba(32,47,39,0.1)] backdrop-blur-md md:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#1f6b52_0%,#154c3b_100%)] text-white shadow-[0_14px_34px_rgba(31,107,82,0.24)]">
            <Leaf size={20} />
          </div>
          <div>
            <p className="display-font text-lg font-bold leading-none text-[var(--text)] md:text-xl">
              Vishwakarma Pharmaceutical
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--text-muted)]">
              Electro Homoeopathic Care
            </p>
          </div>
        </Link>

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
                      logout();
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

                      {/* 
            <Link
              to="/admin"
              className="hidden rounded-full border border-green-100 bg-transparent px-4 py-2 text-sm text-gray-700 transition duration-300 hover:bg-green-100 hover:text-green-800 md:inline-flex"
            >
              Admin
            </Link>
            */}


          <Link
            to="/cart"
            className="inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white shadow transition duration-300 hover:bg-green-700"
          >
            <ShoppingCart size={16} />
            Cart
          </Link>
          
        </div>
      </nav>
    </header>
  );
};

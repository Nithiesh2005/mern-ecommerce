import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiSearch } from 'react-icons/fi';
import { useState } from 'react';
import { useSelector } from 'react-redux';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);

  const cartCount = items.length;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-6">
          <Link to="/" className="text-2xl font-extrabold tracking-tight text-slate-900">
            E-Shop
          </Link>
          <div className="hidden md:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 shadow-sm">
            <FiSearch className="text-slate-400" />
            <input
              type="search"
              placeholder="Search premium products"
              className="min-w-[250px] bg-transparent focus:outline-none text-sm text-slate-700"
            />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
          <Link to="/" className="hover:text-slate-900 transition">Home</Link>
          <Link to="/shop" className="hover:text-slate-900 transition">Shop</Link>
          <Link to="/about" className="hover:text-slate-900 transition">About</Link>
          <Link to="/contact" className="hover:text-slate-900 transition">Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/cart"
            className="relative inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 p-3 text-slate-700 transition hover:border-primary hover:text-primary"
          >
            <FiShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold shadow-lg">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <Link
              to="/profile"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 transition hover:border-primary hover:text-primary"
            >
              <FiUser size={18} />
              <span>{user.firstName}</span>
            </Link>
          ) : (
            <Link
              to="/login"
              className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800"
            >
              Login
            </Link>
          )}

          <button
            className="md:hidden inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-sm"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-50 border-t border-slate-200 py-3 px-4 space-y-2">
          <Link to="/" className="block rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-100 transition">
            Home
          </Link>
          <Link to="/shop" className="block rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-100 transition">
            Shop
          </Link>
          <Link to="/about" className="block rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-100 transition">
            About
          </Link>
          <Link to="/contact" className="block rounded-2xl px-4 py-3 text-slate-700 hover:bg-slate-100 transition">
            Contact
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;

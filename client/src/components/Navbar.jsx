import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBagIcon, UserIcon, Bars3Icon, XMarkIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Shop', to: '/products' },
  { label: 'Lips', to: '/products?category=Lips' },
  { label: 'Eyes', to: '/products?category=Eyes' },
  { label: 'Face', to: '/products?category=Face' },
  { label: 'Skincare', to: '/products?category=Skincare' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setOpen(false); setDropOpen(false); };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-100">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-brand-500 via-brand-400 to-gold-500 text-white text-xs py-2 text-center font-medium tracking-widest uppercase">
        Complimentary shipping on orders $50+ · Free samples with every order
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="font-display text-3xl font-bold text-brand-600 tracking-[0.25em]">LUMIÈRE</Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} to={link.to} className="text-sm text-stone-700 hover:text-brand-500 font-medium tracking-wider uppercase transition-colors">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button className="hidden sm:flex p-2 text-stone-600 hover:text-brand-500 transition-colors" aria-label="Search">
              <MagnifyingGlassIcon className="w-5 h-5" />
            </button>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-stone-700 hover:text-brand-500 transition-colors">
              <ShoppingBagIcon className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand-500 text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-sm">{itemCount}</span>
              )}
            </Link>

            {/* User menu */}
            {user ? (
              <div className="relative">
                <button onClick={() => setDropOpen(!dropOpen)} className="flex items-center gap-2 p-2 text-stone-700 hover:text-brand-500 transition-colors">
                  <UserIcon className="w-6 h-6" />
                  <span className="hidden sm:block text-sm font-medium">{user.name.split(' ')[0]}</span>
                </button>
                {dropOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-petal border border-brand-100 py-2 z-50" onMouseLeave={() => setDropOpen(false)}>
                    <div className="px-4 py-3 border-b border-brand-50">
                      <p className="text-xs text-stone-400">Signed in as</p>
                      <p className="text-sm font-semibold text-stone-900 truncate">{user.email}</p>
                    </div>
                    <Link to="/profile" className="block px-4 py-2.5 text-sm text-stone-700 hover:bg-brand-50 hover:text-brand-600 transition-colors" onClick={() => setDropOpen(false)}>My Profile</Link>
                    <Link to="/orders" className="block px-4 py-2.5 text-sm text-stone-700 hover:bg-brand-50 hover:text-brand-600 transition-colors" onClick={() => setDropOpen(false)}>My Orders</Link>
                    {user.role === 'admin' && <Link to="/admin" className="block px-4 py-2.5 text-sm text-gold-600 font-semibold hover:bg-gold-500/10 transition-colors" onClick={() => setDropOpen(false)}>Admin Panel</Link>}
                    <hr className="my-1 border-brand-50" />
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm text-stone-500 hover:bg-stone-50 hover:text-stone-900 transition-colors">Log Out</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="bg-brand-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-600 transition-colors shadow-soft">Sign In</Link>
            )}

            {/* Mobile toggle */}
            <button className="md:hidden p-2 text-stone-700" onClick={() => setOpen(!open)}>
              {open ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-brand-100 px-4 py-5 space-y-2">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} to={link.to} className="block text-stone-700 font-medium py-2 tracking-wide" onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
          {user && <Link to="/orders" className="block text-stone-700 py-2" onClick={() => setOpen(false)}>My Orders</Link>}
          {user?.role === 'admin' && <Link to="/admin" className="block text-gold-600 font-semibold py-2" onClick={() => setOpen(false)}>Admin Panel</Link>}
        </div>
      )}
    </nav>
  );
}

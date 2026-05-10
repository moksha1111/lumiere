import { Link, useLocation, Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  ChartBarIcon,
  ShoppingBagIcon,
  ClipboardDocumentListIcon,
  UsersIcon,
  EyeIcon,
  ArrowLeftOnRectangleIcon,
  HomeIcon,
} from '@heroicons/react/24/outline';

const LINKS = [
  { to: '/admin', label: 'Dashboard', Icon: ChartBarIcon, exact: true },
  { to: '/admin/products', label: 'Products', Icon: ShoppingBagIcon },
  { to: '/admin/orders', label: 'Orders', Icon: ClipboardDocumentListIcon },
  { to: '/admin/users', label: 'Users', Icon: UsersIcon },
  { to: '/admin/visitors', label: 'Visitors', Icon: EyeIcon },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  if (!user || user.role !== 'admin') return <Navigate to="/" />;

  return (
    <div className="flex min-h-screen bg-stone-50">
      <aside className="w-64 bg-stone-900 text-white flex flex-col p-6 gap-1 fixed h-full border-r border-stone-800">
        <Link to="/" className="mb-10">
          <p className="font-display text-2xl tracking-[0.3em] font-bold text-gold-500">LUMIÈRE</p>
          <p className="text-[10px] tracking-[0.4em] text-brand-300 uppercase mt-1">Admin</p>
        </Link>

        <nav className="flex-1 space-y-1">
          {LINKS.map((link) => {
            const active = link.exact ? location.pathname === link.to : location.pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  active ? 'bg-brand-500 text-white shadow-soft' : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                }`}
              >
                <link.Icon className="w-5 h-5" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-stone-800 pt-4 mt-4 space-y-1">
          <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-stone-400 hover:bg-stone-800 hover:text-white transition-colors">
            <HomeIcon className="w-5 h-5" />
            View Site
          </Link>
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-stone-400 hover:bg-stone-800 hover:text-white transition-colors">
            <ArrowLeftOnRectangleIcon className="w-5 h-5" />
            Log Out
          </button>
          <div className="px-4 pt-3 border-t border-stone-800 mt-2">
            <p className="text-[10px] text-stone-500 uppercase tracking-widest">Signed in as</p>
            <p className="text-xs text-stone-300 truncate">{user.email}</p>
          </div>
        </div>
      </aside>

      <main className="ml-64 flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}

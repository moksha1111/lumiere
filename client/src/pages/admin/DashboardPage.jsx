import { useState, useEffect } from 'react';
import api from '../../utils/axios';
import Spinner from '../../components/Spinner';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/products?limit=1'),
      api.get('/orders'),
      api.get('/users'),
    ]).then(([products, orders, users]) => {
      const totalRevenue = orders.data.reduce((sum, o) => sum + o.totalPrice, 0);
      const pending = orders.data.filter(o => o.status === 'pending').length;
      setStats({
        products: products.data.total,
        orders: orders.data.length,
        users: users.data.length,
        revenue: totalRevenue,
        pending,
      });
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  const cards = [
    { label: 'Total Products', value: stats?.products, icon: '🛍️', color: 'from-brand-400 to-brand-500' },
    { label: 'Total Orders', value: stats?.orders, icon: '📦', color: 'from-purple-400 to-purple-500' },
    { label: 'Pending Orders', value: stats?.pending, icon: '⏳', color: 'from-yellow-400 to-yellow-500' },
    { label: 'Total Customers', value: stats?.users, icon: '👥', color: 'from-green-400 to-green-500' },
    { label: 'Total Revenue', value: `$${stats?.revenue?.toFixed(2)}`, icon: '💎', color: 'from-gold-500 to-gold-600' },
  ];

  return (
    <div>
      <div className="mb-10">
        <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-2">Overview</p>
        <h1 className="font-display text-4xl text-stone-900 font-medium">Dashboard</h1>
        <p className="text-stone-500 font-light mt-1">Your boutique at a glance.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {cards.map(card => (
          <div key={card.label} className="relative bg-white rounded-2xl p-6 border border-brand-100/60 shadow-soft overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full bg-gradient-to-br ${card.color} opacity-10 blur-2xl translate-x-8 -translate-y-8`} />
            <div className="relative">
              <div className="text-3xl mb-3">{card.icon}</div>
              <div className="font-display text-4xl text-stone-900 font-medium">{card.value ?? 0}</div>
              <div className="text-[11px] font-semibold tracking-widest uppercase text-stone-500 mt-2">{card.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 rounded-2xl p-10 text-white shadow-petal">
        <p className="text-brand-100 text-xs font-semibold uppercase tracking-[0.4em] mb-3">Welcome back</p>
        <h2 className="font-display text-3xl mb-3 font-medium">Your LUMIÈRE boutique is thriving.</h2>
        <p className="text-brand-50 font-light max-w-xl">Manage your products, fulfill orders, nurture your customers, and track visitor insights — all from one beautiful place.</p>
      </div>
    </div>
  );
}

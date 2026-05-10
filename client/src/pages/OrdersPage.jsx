import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';
import Spinner from '../components/Spinner';

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  processing: 'bg-blue-100 text-blue-700 border-blue-200',
  shipped: 'bg-purple-100 text-purple-700 border-purple-200',
  delivered: 'bg-green-100 text-green-700 border-green-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/myorders').then(({ data }) => setOrders(data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-3">Your History</p>
        <h1 className="font-display text-5xl text-stone-900 font-medium">My Orders</h1>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-brand-100/60">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="font-display text-2xl text-stone-900 mb-3">No orders yet</h2>
          <Link to="/products" className="inline-block text-brand-600 font-semibold hover:text-brand-700 tracking-widest uppercase text-sm border-b border-brand-600 pb-1">Begin Your Ritual →</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <Link key={order._id} to={`/orders/${order._id}`} className="block bg-white rounded-2xl border border-brand-100/60 hover:border-brand-300 hover:shadow-petal transition-all p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] text-stone-400 tracking-widest uppercase mb-1">Order</p>
                  <p className="font-mono text-sm font-semibold text-stone-700">#{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-xs text-stone-400 mt-2">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${STATUS_COLORS[order.status] || 'bg-stone-100 text-stone-600 border-stone-200'}`}>{order.status}</span>
                  <p className="font-display text-2xl text-stone-900 mt-2">${order.totalPrice?.toFixed(2)}</p>
                  <p className="text-xs text-stone-400">{order.items?.length} {order.items?.length === 1 ? 'piece' : 'pieces'}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

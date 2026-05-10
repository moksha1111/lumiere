import { useState, useEffect } from 'react';
import api from '../../utils/axios';
import Spinner from '../../components/Spinner';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = ['pending','processing','shipped','delivered','cancelled'];
const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders').then(({ data }) => setOrders(data)).finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      setOrders(orders.map(o => o._id === id ? { ...o, status } : o));
      toast.success('Status updated');
    } catch { toast.error('Update failed'); }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="mb-8">
        <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-2">Fulfillment</p>
        <h1 className="font-display text-4xl text-stone-900 font-medium">Orders <span className="text-stone-400 text-2xl font-light">({orders.length})</span></h1>
      </div>

      <div className="bg-white rounded-2xl border border-brand-100/60 overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 border-b border-brand-100">
              <tr>{['Order ID','Customer','Date','Total','Status','Actions'].map(h => (
                <th key={h} className="text-left px-5 py-3 text-[10px] font-bold text-stone-500 uppercase tracking-widest">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-brand-100/50">
              {orders.map(order => (
                <tr key={order._id} className="hover:bg-brand-50/30 transition-colors">
                  <td className="px-5 py-3 font-mono text-xs text-brand-600">#{order._id.slice(-8).toUpperCase()}</td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-stone-900">{order.user?.name || 'Guest'}</p>
                    <p className="text-stone-400 text-xs">{order.user?.email}</p>
                  </td>
                  <td className="px-5 py-3 text-stone-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-5 py-3 font-bold text-stone-900">${order.totalPrice?.toFixed(2)}</td>
                  <td className="px-5 py-3">
                    <select value={order.status} onChange={e => updateStatus(order._id, e.target.value)}
                      className={`text-[10px] font-bold px-3 py-1.5 rounded-full border-0 focus:outline-none cursor-pointer uppercase tracking-widest ${STATUS_COLORS[order.status]}`}>
                      {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-3">
                    <Link to={`/orders/${order._id}`} className="text-brand-500 font-semibold hover:text-brand-700 text-xs tracking-widest uppercase">View →</Link>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan="6" className="px-5 py-10 text-center text-stone-400 font-light">No orders yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

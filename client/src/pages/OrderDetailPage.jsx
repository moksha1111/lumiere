import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/axios';
import Spinner from '../components/Spinner';

const FALLBACK = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=100';
const STATUS_STEPS = ['pending', 'processing', 'shipped', 'delivered'];
const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/orders/${id}`).then(({ data }) => setOrder(data)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (!order) return <div className="text-center py-20 font-display text-2xl text-stone-500">Order not found.</div>;

  const stepIdx = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
        <div>
          <p className="text-[10px] text-stone-400 tracking-widest uppercase mb-1">Order Details</p>
          <h1 className="font-display text-3xl text-stone-900 font-medium">#{order._id.slice(-8).toUpperCase()}</h1>
          <p className="text-xs font-mono text-stone-400 mt-1">{order._id}</p>
        </div>
        <span className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest ${STATUS_COLORS[order.status]}`}>{order.status}</span>
      </div>

      {/* Progress */}
      {order.status !== 'cancelled' && (
        <div className="bg-white rounded-2xl border border-brand-100/60 p-6 mb-6 shadow-soft">
          <div className="flex items-center justify-between">
            {STATUS_STEPS.map((step, i) => (
              <div key={step} className="flex flex-col items-center flex-1 relative">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mb-3 ${i <= stepIdx ? 'bg-brand-500 text-white shadow-soft' : 'bg-stone-100 text-stone-400'}`}>{i + 1}</div>
                <span className={`text-[10px] uppercase tracking-widest font-semibold ${i <= stepIdx ? 'text-brand-600' : 'text-stone-400'}`}>{step}</span>
                {i < STATUS_STEPS.length - 1 && <div className={`absolute top-5 left-1/2 w-full h-0.5 ${i < stepIdx ? 'bg-brand-500' : 'bg-stone-100'}`} />}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Shipping */}
        <div className="bg-white rounded-2xl border border-brand-100/60 p-6 shadow-soft">
          <h2 className="font-display text-xl text-stone-900 mb-4">Shipping Address</h2>
          <address className="text-sm text-stone-600 not-italic space-y-1 font-light">
            <p>{order.shippingAddress?.street}</p>
            <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zip}</p>
            <p>{order.shippingAddress?.country}</p>
          </address>
        </div>

        {/* Payment */}
        <div className="bg-white rounded-2xl border border-brand-100/60 p-6 shadow-soft">
          <h2 className="font-display text-xl text-stone-900 mb-4">Payment</h2>
          <p className="text-sm text-stone-600 capitalize font-light">{order.paymentMethod}</p>
          <p className={`text-xs font-semibold uppercase tracking-widest mt-2 ${order.isPaid ? 'text-green-600' : 'text-yellow-600'}`}>{order.isPaid ? `Paid · ${new Date(order.paidAt).toLocaleDateString()}` : 'Pending'}</p>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white rounded-2xl border border-brand-100/60 p-6 mb-6 shadow-soft">
        <h2 className="font-display text-xl text-stone-900 mb-5">Items</h2>
        <div className="space-y-4">
          {order.items?.map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <img src={item.image || FALLBACK} alt={item.name} className="w-16 h-16 rounded-xl object-cover bg-brand-50"
                onError={e => { e.target.src = FALLBACK; }} />
              <div className="flex-1">
                <p className="font-medium text-stone-900 text-sm">{item.name}</p>
                <p className="text-stone-400 text-xs mt-1">{item.qty} × ${item.price?.toFixed(2)}</p>
              </div>
              <p className="font-semibold text-stone-900">${(item.price * item.qty).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-brand-100 mt-6 pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-stone-500"><span>Subtotal</span><span>${order.itemsPrice?.toFixed(2)}</span></div>
          <div className="flex justify-between text-stone-500"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : `$${order.shippingPrice?.toFixed(2)}`}</span></div>
          <div className="flex justify-between text-stone-500"><span>Tax</span><span>${order.taxPrice?.toFixed(2)}</span></div>
          <div className="flex justify-between font-display text-xl text-stone-900 border-t border-brand-100 pt-3"><span>Total</span><span>${order.totalPrice?.toFixed(2)}</span></div>
        </div>
      </div>

      <Link to="/orders" className="text-brand-600 font-semibold text-sm hover:text-brand-700 tracking-widest uppercase border-b border-brand-600 pb-1">← Back to Orders</Link>
    </div>
  );
}

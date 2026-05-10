import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../utils/axios';
import toast from 'react-hot-toast';

const FALLBACK = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=200';

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ street: '', city: '', state: '', zip: '', country: 'US' });
  const [paymentMethod, setPaymentMethod] = useState('card');

  const items = cart?.items || [];
  const itemsPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shippingPrice = itemsPrice > 50 ? 0 : 9.99;
  const taxPrice = itemsPrice * 0.08;
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) { toast.error('Your bag is empty'); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/orders', {
        items: items.map(i => ({ product: i.product, name: i.name, image: i.image, price: i.price, qty: i.qty })),
        shippingAddress: form,
        paymentMethod,
        itemsPrice: parseFloat(itemsPrice.toFixed(2)),
        shippingPrice: parseFloat(shippingPrice.toFixed(2)),
        taxPrice: parseFloat(taxPrice.toFixed(2)),
        totalPrice: parseFloat(totalPrice.toFixed(2))
      });
      await clearCart();
      toast.success('Order placed successfully');
      navigate(`/orders/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-3">Almost Yours</p>
        <h1 className="font-display text-5xl text-stone-900 font-medium">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          {/* Shipping */}
          <div className="bg-white rounded-2xl border border-brand-100/60 p-8 shadow-soft">
            <h2 className="font-display text-2xl text-stone-900 font-medium mb-6">Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[['street','Street Address','col-span-2'],['city','City',''],['state','State',''],['zip','ZIP Code',''],['country','Country','']].map(([field, label, cls]) => (
                <div key={field} className={cls}>
                  <label className="block text-xs font-semibold tracking-widest uppercase text-stone-500 mb-2">{label}</label>
                  <input required value={form[field]} onChange={e => setForm({...form, [field]: e.target.value})} className="w-full border border-brand-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500" />
                </div>
              ))}
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl border border-brand-100/60 p-8 shadow-soft">
            <h2 className="font-display text-2xl text-stone-900 font-medium mb-6">Payment Method</h2>
            <div className="space-y-3">
              {[['card','💳 Credit / Debit Card'],['paypal','🅿️ PayPal'],['cod','📦 Cash on Delivery']].map(([val, label]) => (
                <label key={val} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${paymentMethod === val ? 'border-brand-500 bg-brand-50/50' : 'border-brand-100 hover:border-brand-300'}`}>
                  <input type="radio" name="payment" value={val} checked={paymentMethod === val} onChange={() => setPaymentMethod(val)} className="accent-brand-500" />
                  <span className="font-medium text-sm">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-brand-500 text-white py-4 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 disabled:opacity-50 transition-colors shadow-soft">
            {loading ? 'Placing Order...' : `Place Order — $${totalPrice.toFixed(2)}`}
          </button>
        </form>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-brand-100/60 p-8 h-fit shadow-soft sticky top-28">
          <h2 className="font-display text-2xl text-stone-900 font-medium mb-6">Order Summary</h2>
          <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
            {items.map(i => (
              <div key={i.product} className="flex gap-3">
                <img src={i.image || FALLBACK} alt={i.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0 bg-brand-50" onError={e => { e.target.src = FALLBACK; }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-stone-900 line-clamp-1">{i.name}</p>
                  <p className="text-xs text-stone-500 mt-0.5">× {i.qty}</p>
                </div>
                <span className="text-sm font-semibold">${(i.price * i.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-brand-100 pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-stone-500">Subtotal</span><span className="font-medium">${itemsPrice.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-stone-500">Shipping</span><span className="font-medium">{shippingPrice === 0 ? 'Free' : `$${shippingPrice.toFixed(2)}`}</span></div>
            <div className="flex justify-between"><span className="text-stone-500">Tax</span><span className="font-medium">${taxPrice.toFixed(2)}</span></div>
            <div className="border-t border-brand-100 pt-2 flex justify-between font-display text-xl text-stone-900"><span>Total</span><span>${totalPrice.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

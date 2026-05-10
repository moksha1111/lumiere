import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { TrashIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';

const FALLBACK = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=200';

export default function CartPage() {
  const { cart, removeFromCart, addToCart, itemCount } = useCart();

  const items = cart?.items || [];
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-7xl mb-6">🛍️</div>
        <h2 className="font-display text-4xl text-stone-900 mb-4 font-medium">Your bag is empty</h2>
        <p className="text-stone-500 mb-10 font-light">Discover something beautiful to begin.</p>
        <Link to="/products" className="inline-block bg-brand-500 text-white px-10 py-4 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 transition-colors shadow-soft">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <p className="text-brand-500 text-xs font-semibold uppercase tracking-[0.4em] mb-3">Your Selection</p>
        <h1 className="font-display text-5xl text-stone-900 font-medium">Your Bag</h1>
        <p className="text-stone-500 mt-2 font-light">{itemCount} {itemCount === 1 ? 'piece' : 'pieces'}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.product} className="bg-white rounded-2xl border border-brand-100/60 p-5 flex gap-5 shadow-soft">
              <img src={item.image || FALLBACK} alt={item.name}
                className="w-24 h-24 rounded-2xl object-cover flex-shrink-0 bg-brand-50"
                onError={e => { e.target.src = FALLBACK; }} />
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-lg text-stone-900 line-clamp-1">{item.name}</h3>
                {item.shade && <p className="text-xs text-stone-500 italic mt-0.5">• {item.shade}</p>}
                <p className="text-brand-600 font-semibold mt-2">${item.price?.toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border border-brand-200 rounded-xl">
                    <button onClick={() => item.qty > 1 ? addToCart(item.product, item.qty - 1) : removeFromCart(item.product)} className="p-2 hover:bg-brand-50 rounded-l-xl transition-colors"><MinusIcon className="w-3 h-3" /></button>
                    <span className="px-4 text-sm font-semibold">{item.qty}</span>
                    <button onClick={() => addToCart(item.product, item.qty + 1)} className="p-2 hover:bg-brand-50 rounded-r-xl transition-colors"><PlusIcon className="w-3 h-3" /></button>
                  </div>
                  <button onClick={() => removeFromCart(item.product)} className="text-stone-400 hover:text-brand-500 transition-colors text-xs tracking-widest uppercase font-semibold flex items-center gap-1">
                    <TrashIcon className="w-4 h-4" /> Remove
                  </button>
                </div>
              </div>
              <div className="text-right">
                <span className="font-display text-xl text-stone-900">${(item.price * item.qty).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-brand-100/60 p-8 h-fit sticky top-28 shadow-soft">
          <h2 className="font-display text-2xl text-stone-900 font-medium mb-6">Order Summary</h2>

          {subtotal < 50 && (
            <div className="bg-gradient-to-r from-brand-50 to-cream rounded-xl p-4 mb-6 border border-brand-100">
              <p className="text-xs text-brand-700 font-medium mb-2">
                <span className="text-brand-600 font-bold">${(50 - subtotal).toFixed(2)}</span> from free shipping
              </p>
              <div className="h-1.5 bg-brand-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-brand-400 to-brand-500 rounded-full transition-all" style={{ width: `${Math.min((subtotal / 50) * 100, 100)}%` }} />
              </div>
            </div>
          )}

          <div className="space-y-3 text-sm mb-6">
            <div className="flex justify-between"><span className="text-stone-500">Subtotal</span><span className="font-medium">${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-stone-500">Shipping</span><span className="font-medium">{shipping === 0 ? <span className="text-green-600">Complimentary</span> : `$${shipping.toFixed(2)}`}</span></div>
            <div className="flex justify-between"><span className="text-stone-500">Tax (8%)</span><span className="font-medium">${tax.toFixed(2)}</span></div>
            <div className="border-t border-brand-100 pt-3 flex justify-between font-display text-xl text-stone-900"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>

          <Link to="/checkout" className="block w-full text-center bg-brand-500 text-white py-4 rounded-xl font-semibold text-sm tracking-widest uppercase hover:bg-brand-600 transition-colors shadow-soft">Checkout</Link>
          <Link to="/products" className="block w-full text-center text-stone-500 mt-3 hover:text-brand-500 transition-colors text-xs tracking-widest uppercase font-semibold">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}

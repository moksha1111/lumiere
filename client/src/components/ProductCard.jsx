import { Link } from 'react-router-dom';
import { StarIcon, HeartIcon } from '@heroicons/react/24/solid';
import { HeartIcon as HeartOutline } from '@heroicons/react/24/outline';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import toast from 'react-hot-toast';

const FALLBACK = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [wished, setWished] = useState(false);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { navigate('/login'); return; }
    try {
      await addToCart(product._id, 1);
      toast.success('Added to bag');
    } catch {
      toast.error('Failed to add to bag');
    }
  };

  const toggleWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setWished((w) => !w);
  };

  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const shade = product.shade || product.tags?.[0];

  return (
    <Link to={`/products/${product._id}`} className="group bg-white rounded-2xl overflow-hidden border border-brand-100/60 hover:border-brand-300 hover:shadow-petal transition-all duration-500 hover:-translate-y-1">
      <div className="relative overflow-hidden bg-gradient-to-br from-brand-50 to-cream aspect-square">
        <img
          src={product.images?.[0] || FALLBACK}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          onError={(e) => { e.target.src = FALLBACK; }}
        />
        {discount && (
          <span className="absolute top-3 left-3 bg-brand-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider uppercase shadow-sm">−{discount}%</span>
        )}
        <button onClick={toggleWish} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:bg-brand-500 hover:text-white transition-colors group/heart shadow-sm">
          {wished ? <HeartIcon className="w-4 h-4 text-brand-500 group-hover/heart:text-white" /> : <HeartOutline className="w-4 h-4 text-stone-600 group-hover/heart:text-white" />}
        </button>
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-stone-900/40 flex items-center justify-center backdrop-blur-sm">
            <span className="bg-white text-stone-900 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase">Sold Out</span>
          </div>
        )}
      </div>
      <div className="p-5">
        <p className="text-[10px] text-gold-600 font-semibold uppercase tracking-[0.2em] mb-1.5">{product.category}</p>
        <h3 className="font-display text-lg text-stone-900 line-clamp-1 group-hover:text-brand-600 transition-colors">{product.name}</h3>
        {shade && (
          <p className="text-xs text-stone-500 italic mt-0.5 mb-2">• {shade}</p>
        )}
        <div className="flex items-center gap-1 mb-3">
          {[1,2,3,4,5].map((s) => (
            <StarIcon key={s} className={`w-3.5 h-3.5 ${s <= Math.round(product.rating || 0) ? 'text-gold-500' : 'text-stone-200'}`} />
          ))}
          <span className="text-[11px] text-stone-400 ml-1">({product.numReviews || 0})</span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-brand-100/60">
          <div>
            <span className="text-lg font-semibold text-stone-900">${product.price?.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-stone-400 line-through ml-2">${product.originalPrice?.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="bg-brand-500 text-white text-xs font-semibold px-4 py-2 rounded-xl hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors tracking-wider uppercase"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </Link>
  );
}
